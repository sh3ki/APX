<?php

namespace App\Http\Controllers;

use App\Models\ContactInquiry;
use App\Models\CompanySetting;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class PublicSiteController extends Controller
{
    private function company(): array
    {
        $settings = CompanySetting::publicValues();
        unset($settings['notification_email']);

        return $settings;
    }

    public function home(): Response
    {
        return Inertia::render('Home', ['company' => $this->company()]);
    }

    public function checkUsername(Request $request)
    {
        $username = trim((string) $request->query('username', ''));

        if ($username === '' || ! preg_match('/^[A-Za-z0-9_-]{3,40}$/', $username)) {
            return response()->json(['available' => false, 'valid' => false]);
        }

        $taken = User::whereRaw('LOWER(username) = ?', [strtolower($username)])->exists();

        return response()->json(['available' => ! $taken, 'valid' => true]);
    }

    public function submitInquiry(Request $request)
    {
        $identity = 'contact-inquiry:'.$request->ip().'|'.$request->session()->getId();

        if (RateLimiter::tooManyAttempts($identity.':cooldown', 1)) {
            throw ValidationException::withMessages([
                'email' => 'Please wait 15 seconds before sending another inquiry.',
            ]);
        }

        if (RateLimiter::tooManyAttempts($identity.':minute', 3)) {
            throw ValidationException::withMessages([
                'email' => 'You can send up to 3 inquiries per minute. Please try again shortly.',
            ]);
        }

        if (RateLimiter::tooManyAttempts($identity.':hour', 5)) {
            throw ValidationException::withMessages([
                'email' => 'The inquiry limit has been reached. Please try again later.',
            ]);
        }

        $data = $request->validate([
            'full_name' => ['nullable', 'string', 'max:160'],
            'company_name' => ['required', 'string', 'max:180'],
            'email' => ['required', 'email', 'max:254'],
            'phone' => ['required', 'string', 'regex:/^[0-9+() .-]{7,40}$/'],
            'inquiry_type' => ['required', 'string', 'max:80'],
            'message' => ['required', 'string', 'max:3000'],
            'consent' => ['sometimes', 'accepted'],
            'website' => ['nullable', 'max:0'],
        ]);

        $inquiry = ContactInquiry::create([
            'reference_number' => 'INQ-'.now()->format('Ymd').'-'.strtoupper(Str::random(8)),
            'full_name' => $data['full_name'] ?? Str::before($data['email'], '@'),
            'company_name' => $data['company_name'] ?? null,
            'email' => $data['email'],
            'phone' => $data['phone'],
            'inquiry_type' => $data['inquiry_type'],
            'message' => $data['message'],
            'status' => ContactInquiry::STATUSES[0],
            'consent_at' => now(),
        ]);

        // Count only successfully stored inquiries. The cooldown applies to
        // the same browser session and IP, preventing rapid duplicate sends.
        RateLimiter::hit($identity.':cooldown', 15);
        RateLimiter::hit($identity.':minute', 60);
        RateLimiter::hit($identity.':hour', 3600);

        if ($request->expectsJson()) {
            return response()->json([
                'message' => 'Your inquiry has been received.',
                'reference' => $inquiry->reference_number,
            ], 201);
        }

        return back()->with('inquirySuccess', ['reference' => $inquiry->reference_number]);
    }

    public function privacy(): Response
    {
        return Inertia::render('Legal', ['kind' => 'Privacy Policy', 'company' => $this->company()]);
    }

    public function terms(): Response
    {
        return Inertia::render('Legal', ['kind' => 'Terms of Use', 'company' => $this->company()]);
    }
}
