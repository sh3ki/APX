<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\ProfileDeleteRequest;
use App\Http\Requests\Settings\ProfileUpdateRequest;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    /**
     * Show the user's profile settings page.
     */
    public function edit(Request $request): Response
    {
        return Inertia::render('settings/profile', [
            'mustVerifyEmail' => $request->user() instanceof MustVerifyEmail,
            'status' => $request->session()->get('status'),
        ]);
    }

    /**
     * Update the user's profile information.
     */
    public function update(ProfileUpdateRequest $request): RedirectResponse
    {
        $user = $request->user();
        $validated = $request->validated();
        $profilePicture = $request->file('profile_picture');
        unset($validated['profile_picture']);

        $user->fill($validated);

        if ($profilePicture) {
            $directory = public_path('profile-pictures');
            File::ensureDirectoryExists($directory);

            if ($user->profile_picture_path) {
                $previousPath = public_path($user->profile_picture_path);
                if (File::exists($previousPath)) {
                    File::delete($previousPath);
                }
            }

            $filename = Str::uuid()->toString().'.'.$profilePicture->getClientOriginalExtension();
            $profilePicture->move($directory, $filename);
            $user->profile_picture_path = 'profile-pictures/'.$filename;
        }

        if ($user->isDirty('email')) {
            $user->email_verified_at = null;
        }

        $user->save();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Profile updated.')]);

        return to_route('profile.account');
    }

    /**
     * Delete the user's profile.
     */
    public function destroy(ProfileDeleteRequest $request): RedirectResponse
    {
        $user = $request->user();

        if ($user->profile_picture_path) {
            $profilePicturePath = public_path($user->profile_picture_path);
            if (File::exists($profilePicturePath)) {
                File::delete($profilePicturePath);
            }
        }

        Auth::logout();

        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
