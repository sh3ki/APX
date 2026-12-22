<?php

namespace App\Http\Controllers;

use App\Models\ContactInquiry;
use App\Models\CompanySetting;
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

    public function submitInquiry(Request $request)
    {
        $identity = 'contact-inquiry:'.$request->ip().'|'.$request->session()->getId();

        if (RateLimiter::tooManyAttempts($identity.':minute', 1)) {
            throw ValidationException::withMessages([
                'email' => 'Please wait one minute before sending another inquiry.',
            ]);
        }

        if (RateLimiter::tooManyAttempts($identity.':hour', 5)) {
            throw ValidationException::withMessages([
                'email' => 'The inquiry limit has been reached. Please try again later.',
            ]);
        }

        $data = $request->validate([
            'email' => ['required', 'email', 'max:254'],
            'phone' => ['required', 'regex:/^09\d{2} \d{3} \d{4}$/'],
            'inquiry_type' => ['required', 'string', 'max:80'],
            'message' => ['required', 'string', 'max:5000'],
        ]);

        RateLimiter::hit($identity.':minute', 60);
        RateLimiter::hit($identity.':hour', 3600);

        ContactInquiry::create([
            'reference_number' => 'INQ-'.strtoupper(Str::random(8)),
            'full_name' => Str::before($data['email'], '@'),
            'email' => $data['email'],
            'phone' => $data['phone'],
            'inquiry_type' => $data['inquiry_type'],
            'message' => $data['message'],
            'consent_at' => now(),
        ]);

        return back()->with('success', 'Your inquiry has been received.');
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
