<?php

namespace App\Http\Controllers;

use App\Models\Affiliation;
use App\Models\ContainerType;
use App\Models\ContainerYard;
use App\Models\ContainerYardBookingSlot;
use App\Models\ShippingLine;
use App\Models\Wallet;
use App\Models\YardBooking;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Str;

class ClientDashboardController extends Controller
{
    public function __invoke(Request $request): Response|\Illuminate\Http\RedirectResponse
    {
        $user = $request->user();

        if ($user?->isContainerYardAdministrator() && $user->containerYard) {
            return redirect('/'.$user->containerYard->code.'/dashboard');
        }

        if ($user?->isAdministrator()) {
            return redirect('/admin/dashboard');
        }

        return $this->home($request);
    }

    public function home(Request $request): Response
    {
        $user = $request->user();
        $wallet = Wallet::firstOrCreate(['user_id' => $user->id], ['balance' => 0, 'currency' => 'PHP']);

        return Inertia::render('client/BookingDashboard', [
            'wallet' => $wallet,
            'bookings' => YardBooking::with(['yard', 'shippingLine', 'containerType', 'bookingSlot', 'affiliation'])
                ->where('user_id', $user->id)->latest()->get(),
            'bookingOptions' => [
                'yards' => ContainerYard::where('is_active', true)->orderBy('name')->get(['id', 'name', 'code']),
                'shippingLines' => ShippingLine::where('is_active', true)->orderBy('name')->get(['id', 'name', 'code', 'container_yard_id']),
                'containerTypes' => ContainerType::where('is_active', true)->orderBy('name')->get(['id', 'name', 'code', 'size', 'type']),
                'affiliations' => Affiliation::where('is_active', true)->orderBy('name')->get(['id', 'name', 'code']),
                'slots' => ContainerYardBookingSlot::where('is_available', true)
                    ->whereColumn('reserved_count', '<', 'capacity')
                    ->whereDate('booking_date', '>=', today())
                    ->orderBy('booking_date')->orderBy('time_slot')->get(['id', 'container_yard_id', 'booking_date', 'time_slot']),
            ],
            'operatingHours' => ContainerYard::with(['operatingHours' => fn ($query) => $query->orderBy('day_of_week')])
                ->where('is_active', true)->orderBy('name')->get(['id', 'name', 'code']),
        ]);
    }

    public function storeBooking(Request $request): \Illuminate\Http\RedirectResponse
    {
        $data = $request->validate([
            'container_yard_id' => ['required', 'integer', 'exists:container_yards,id'],
            'transaction_type' => ['required', 'in:safekeeping,return,withdrawal'],
            'shipping_line_id' => ['required', 'integer', 'exists:shipping_lines,id'],
            'container_type_id' => ['required', 'integer', 'exists:container_types,id'],
            'booking_slot_id' => ['required', 'integer', 'exists:container_yard_booking_slots,id'],
            'container_number' => ['required', 'string', 'size:11', 'regex:/^[A-Za-z0-9]{11}$/'],
            'is_empty' => ['required', 'boolean'],
            'truck_plate_number' => ['required', 'string', 'max:32'],
            'affiliation_id' => ['required', 'integer', 'exists:affiliations,id'],
            'client_notes' => ['nullable', 'string', 'max:3000'],
        ]);

        \Illuminate\Support\Facades\DB::transaction(function () use ($request, &$data): void {
            $slot = ContainerYardBookingSlot::whereKey($data['booking_slot_id'])->lockForUpdate()->firstOrFail();
            abort_unless($slot->container_yard_id === (int) $data['container_yard_id'], 422, 'The selected slot does not belong to that yard.');
            abort_unless($slot->is_available && $slot->reserved_count < $slot->capacity, 422, 'The selected time slot is no longer available.');
            abort_unless(ContainerYard::whereKey($data['container_yard_id'])->where('is_active', true)->exists(), 422, 'The selected yard is unavailable.');
            abort_unless(ShippingLine::whereKey($data['shipping_line_id'])->where('is_active', true)->where(function ($query) use ($data) { $query->whereNull('container_yard_id')->orWhere('container_yard_id', $data['container_yard_id']); })->exists(), 422, 'The selected shipping line is not available for that yard.');

            $booking = YardBooking::create([
                ...$data,
                'reference_number' => 'CARGOSPACE-'.strtoupper(Str::random(10)),
                'user_id' => $request->user()->id,
                'container_number' => strtoupper($data['container_number']),
                'status' => 'active',
            ]);
            $slot->increment('reserved_count');
            $slot->refresh();
            if ($slot->reserved_count >= $slot->capacity) {
                $slot->update(['is_available' => false]);
            }
            $data['reference_number'] = $booking->reference_number;
        });

        return back()->with('success', 'Booking submitted successfully.');
    }
}
