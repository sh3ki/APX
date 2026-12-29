<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;
use Throwable;

class GoogleAuthController extends Controller
{
    public function redirect(): RedirectResponse
    {
        $this->ensureConfigured();

        return Socialite::driver('google')->scopes(['openid', 'profile', 'email'])->redirect();
    }

    public function callback(): RedirectResponse
    {
        $this->ensureConfigured();

        try {
            $googleUser = Socialite::driver('google')->user();
            $user = User::where('email', strtolower((string) $googleUser->getEmail()))->first();

            if (! $user || ! $user->isAdministrator()) {
                return redirect('/login')->withErrors(['email' => 'This Google account is not authorized for APX administration.']);
            }

            Auth::login($user, true);

            return redirect()->intended('/admin/dashboard');
        } catch (Throwable) {
            return redirect('/login')->withErrors(['email' => 'Google sign-in could not be completed. Please try again.']);
        }
    }

    private function ensureConfigured(): void
    {
        abort_unless(config('services.google.client_id') && config('services.google.client_secret'), 503, 'Google sign-in is not configured yet.');
    }
}
