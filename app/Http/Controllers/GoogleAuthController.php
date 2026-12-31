<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Wallet;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Laravel\Socialite\Facades\Socialite;
use Illuminate\Support\Str;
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
            $email = strtolower(trim((string) $googleUser->getEmail()));

            if ($email === '') {
                return redirect('/login')->withErrors(['email' => 'Google did not provide an email address.']);
            }

            $user = User::where('google_id', (string) $googleUser->getId())
                ->orWhere('email', $email)
                ->first();

            if (! $user) {
                $user = User::create([
                    'name' => trim((string) ($googleUser->getName() ?: $googleUser->getNickname() ?: 'Google user')),
                    'email' => $email,
                    'google_id' => (string) $googleUser->getId(),
                    'profile_picture_path' => $this->downloadProfilePicture($googleUser->getAvatar()),
                    'password' => Hash::make(Str::random(64)),
                    'role' => 'client',
                    'is_active' => false,
                    'registration_status' => User::REGISTRATION_PENDING,
                ]);
                Wallet::create(['user_id' => $user->id, 'balance' => 0, 'currency' => 'PHP']);

                return redirect('/login')->with('success', 'Your Google registration was submitted and is pending admin approval.');
            }

            if (! $user->google_id) {
                $user->google_id = (string) $googleUser->getId();
                $user->save();
            }

            if (! $user->is_active) {
                return redirect('/login')->withErrors(['email' => 'This CARGOSPACE account is awaiting approval.']);
            }

            Auth::login($user, true);

            if ($user->isContainerYardAdministrator() && $user->containerYard) {
                return redirect('/'.$user->containerYard->code.'/dashboard');
            }
            return redirect($user->isAdministrator() ? '/admin/dashboard' : '/my-bookings');
        } catch (Throwable $exception) {
            Log::error('Google sign-in callback failed.', [
                'message' => $exception->getMessage(),
                'exception' => $exception::class,
            ]);

            return redirect('/login')->withErrors(['email' => 'Google sign-in could not be completed. Please try again.']);
        }
    }

    private function ensureConfigured(): void
    {
        abort_unless(config('services.google.client_id') && config('services.google.client_secret'), 503, 'Google sign-in is not configured yet.');
    }

    private function downloadProfilePicture(?string $avatarUrl): ?string
    {
        if (! $avatarUrl) {
            return null;
        }

        try {
            $response = Http::timeout(10)->get($avatarUrl);
            $contents = $response->successful() ? $response->body() : '';

            if ($contents === '' || strlen($contents) > 5 * 1024 * 1024) {
                return null;
            }

            $imageInfo = @getimagesizefromstring($contents);
            $extension = match ($imageInfo['mime'] ?? null) {
                'image/jpeg' => 'jpg',
                'image/png' => 'png',
                'image/webp' => 'webp',
                default => null,
            };

            if (! $extension) {
                return null;
            }

            $directory = public_path('profile-pictures');
            File::ensureDirectoryExists($directory);
            $filename = 'google-'.Str::uuid()->toString().'.'.$extension;
            File::put($directory.DIRECTORY_SEPARATOR.$filename, $contents);

            return 'profile-pictures/'.$filename;
        } catch (Throwable) {
            return null;
        }
    }
}
