<?php

namespace App\Http\Controllers;

use App\Enums\BookingStatus;
use App\Models\Booking;
use App\Models\CompanySetting;
use App\Models\ContactInquiry;
use App\Models\Service;
use App\Notifications\BookingStatusChanged;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AdminPortalController extends Controller
{
    public function dashboard()
    {
        return Inertia::render('admin/Dashboard', [
            'counts' => [
                'pending' => Booking::where('status', BookingStatus::Pending)->count(),
                'confirmed' => Booking::where('status', BookingStatus::Confirmed)->count(),
                'completed' => Booking::where('status', BookingStatus::Completed)->count(),
                'inquiries' => ContactInquiry::where('status', 'New')->count(),
            ],
            'bookings' => Booking::with('service')->latest()->limit(6)->get(),
            'inquiries' => ContactInquiry::latest()->limit(5)->get(),
        ]);
    }

    public function bookings(Request $request)
    {
        $query = Booking::with('service')->latest();
        if ($request->filled('search')) {
            $query->where('reference_number', 'like', '%'.addcslashes($request->string('search'), '%_').'%');
        }
        if ($request->filled('status')) {
            $query->where('status', $request->string('status'));
        }
        if ($request->filled('service')) {
            $query->where('service_id', $request->integer('service'));
        }

        return Inertia::render('admin/Bookings', [
            'bookings' => $query->paginate(20)->withQueryString(),
            'services' => Service::orderBy('name')->get(['id', 'name']),
            'filters' => $request->only('search', 'status', 'service'),
        ]);
    }

    public function showBooking(Booking $booking)
    {
        $booking->setAttribute('scheduled_at_local', $booking->scheduled_at?->timezone('Asia/Manila')->format('Y-m-d\TH:i'));

        return Inertia::render('admin/BookingDetail', ['booking' => $booking->load(['service', 'containers', 'statusHistory.user'])]);
    }

    public function updateBooking(Request $request, Booking $booking)
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(array_column(BookingStatus::cases(), 'value'))],
            'notes' => ['nullable', 'string', 'max:2000'],
            'scheduled_at' => [Rule::requiredIf($request->input('status') === BookingStatus::Confirmed->value), 'nullable', 'date'],
        ]);
        $previous = $booking->status;
        $next = BookingStatus::from($data['status']);
        abort_unless($previous === $next || in_array($next, $previous->next(), true), 422, 'That status change is not allowed.');

        DB::transaction(function () use ($booking, $previous, $next, $data, $request) {
            $booking->update(['status' => $next, 'scheduled_at' => ! empty($data['scheduled_at']) ? Carbon::parse($data['scheduled_at'], 'Asia/Manila')->utc() : $booking->scheduled_at]);
            if ($previous !== $next) {
                $booking->statusHistory()->create([
                    'changed_by' => $request->user()->id,
                    'previous_status' => $previous->value,
                    'new_status' => $next->value,
                    'notes' => $data['notes'] ?? null,
                ]);
            }
        });
        if ($previous !== $next && config('mail.default') !== 'log') {
            try {
                Notification::route('mail', $booking->email)->notify(new BookingStatusChanged($booking->refresh()));
            } catch (\Throwable $exception) {
                Log::warning('APX booking status email notification failed.', ['booking_id' => $booking->id, 'recipient' => $booking->email, 'exception' => $exception->getMessage()]);
            }
        }

        return back()->with('success', 'Booking record updated.');
    }

    public function exportBookings()
    {
        return response()->streamDownload(function () {
            $stream = fopen('php://output', 'w');
            fputcsv($stream, ['Reference', 'Service', 'Status', 'Requested date', 'Company', 'Contact', 'Email', 'Phone', 'Submitted']);
            Booking::with('service')->orderByDesc('created_at')->chunk(500, function ($bookings) use ($stream) {
                foreach ($bookings as $booking) {
                    fputcsv($stream, [$booking->reference_number, $booking->service->name, $booking->status->value, $booking->requested_date?->toDateString(), $booking->company_name, $booking->contact_person, $booking->email, $booking->phone, $booking->created_at->toIso8601String()]);
                }
            });
            fclose($stream);
        }, 'apx-bookings-'.now()->format('Ymd').'.csv', ['Content-Type' => 'text/csv; charset=UTF-8']);
    }

    public function inquiries(Request $request)
    {
        $query = ContactInquiry::with('assignee')->latest();
        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('reference_number', 'like', '%'.$request->string('search').'%')->orWhere('full_name', 'like', '%'.$request->string('search').'%')->orWhere('email', 'like', '%'.$request->string('search').'%');
            });
        }
        if ($request->filled('status')) {
            $query->where('status', $request->string('status'));
        }

        return Inertia::render('admin/Inquiries', ['inquiries' => $query->paginate(20)->withQueryString(), 'filters' => $request->only('search', 'status')]);
    }

    public function showInquiry(ContactInquiry $inquiry)
    {
        return Inertia::render('admin/InquiryDetail', ['inquiry' => $inquiry->load('assignee')]);
    }

    public function updateInquiry(Request $request, ContactInquiry $inquiry)
    {
        $data = $request->validate(['status' => ['required', Rule::in(['New', 'Reviewed', 'Responded', 'Archived'])]]);
        $inquiry->update(['status' => $data['status'], 'replied_at' => $data['status'] === 'Responded' ? now() : $inquiry->replied_at]);

        return back()->with('success', 'Inquiry status updated.');
    }

    public function services()
    {
        return Inertia::render('admin/Services', ['services' => Service::orderBy('display_order')->get()]);
    }

    public function updateService(Request $request, Service $service)
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:140'],
            'short_description' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string', 'max:3000'],
            'display_order' => ['required', 'integer', 'min:0', 'max:999'],
            'is_active' => ['required', 'boolean'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);
        if ($request->hasFile('image')) {
            if ($service->image_path && str_starts_with($service->image_path, 'storage/')) {
                Storage::disk('public')->delete(substr($service->image_path, 8));
            }
            $data['image_path'] = 'storage/'.$request->file('image')->store('services', 'public');
        }
        unset($data['image']);
        $service->update($data);

        return back()->with('success', 'Service updated.');
    }

    public function settings()
    {
        return Inertia::render('admin/Settings', ['settings' => CompanySetting::publicValues() + ['notification_email' => CompanySetting::where('key', 'notification_email')->value('value') ?? '']]);
    }

    public function updateSettings(Request $request)
    {
        $data = $request->validate([
            'public_display_name' => ['nullable', 'string', 'max:160'],
            'contact_email' => ['nullable', 'email', 'max:254'],
            'contact_phone' => ['nullable', 'string', 'max:40'],
            'office_address' => ['nullable', 'string', 'max:500'],
            'yard_address' => ['nullable', 'string', 'max:500'],
            'office_hours' => ['nullable', 'string', 'max:180'],
            'map_url' => ['nullable', 'url', 'max:1000'],
            'notification_email' => ['nullable', 'email', 'max:254'],
            'logo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);
        if ($request->hasFile('logo')) {
            $old = CompanySetting::where('key', 'logo_path')->value('value');
            if ($old && str_starts_with($old, 'storage/')) {
                Storage::disk('public')->delete(substr($old, 8));
            }
            $data['logo_path'] = 'storage/'.$request->file('logo')->store('branding', 'public');
        }
        unset($data['logo']);
        foreach ($data as $key => $value) {
            CompanySetting::updateOrCreate(['key' => $key], ['value' => $value]);
        }

        return back()->with('success', 'Company contact settings updated.');
    }
}
