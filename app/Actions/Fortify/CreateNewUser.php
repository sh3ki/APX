<?php

namespace App\Actions\Fortify;

use App\Concerns\PasswordValidationRules;
use App\Concerns\ProfileValidationRules;
use App\Models\User;
use App\Models\Wallet;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Laravel\Fortify\Contracts\CreatesNewUsers;

class CreateNewUser implements CreatesNewUsers
{
    use PasswordValidationRules, ProfileValidationRules;

    /**
     * Validate and create a newly registered user.
     *
     * @param  array<string, mixed>  $input
     */
    public function create(array $input): User
    {
        // The registration form collects the contact person as the account's
        // display name. Normalize that into Fortify's shared `name` field so
        // the registration contract remains valid without requiring a hidden
        // duplicate input in the browser.
        $input['name'] = $input['name'] ?? $input['contact_person'] ?? null;

        Validator::make($input, [
            ...$this->profileRules(),
            'username' => ['required', 'string', 'alpha_dash', 'min:3', 'max:40', 'unique:users,username'],
            'company_name' => ['required', 'string', 'max:180'],
            'business_address' => ['required', 'string', 'max:1000'],
            'company_type' => ['required', 'in:Trucking Company,Broker,Forwarder,Consignee,Shipping Line'],
            'contact_person' => ['required', 'string', 'max:180'],
            'position' => ['required', 'string', 'max:120'],
            'mobile_number' => ['required', 'regex:/^09\d{2} \d{3} \d{4}$/'],
            'attachments' => ['nullable', 'array', 'max:3'],
            'attachments.*' => ['file', 'mimes:pdf', 'max:10240'],
            'password' => $this->passwordRules(),
        ])->validate();

        return DB::transaction(function () use ($input): User {
            $user = User::create([
                'name' => $input['contact_person'],
                'email' => strtolower($input['email']),
                'username' => strtolower($input['username']),
                'password' => $input['password'],
                'role' => 'client',
                'is_admin' => false,
                'is_container_yard_admin' => false,
                'is_active' => false,
                'company_name' => $input['company_name'],
                'business_address' => $input['business_address'],
                'company_type' => $input['company_type'],
                'contact_person' => $input['contact_person'],
                'position' => $input['position'],
                'mobile_number' => $input['mobile_number'],
                'registration_status' => User::REGISTRATION_PENDING,
            ]);
            Wallet::create(['user_id' => $user->id, 'balance' => 0, 'currency' => 'PHP']);

            foreach ($input['attachments'] ?? [] as $attachment) {
                $path = $attachment->store("registration-documents/{$user->id}", 'private');
                $user->registrationAttachments()->create([
                    'file_path' => $path,
                    'original_name' => $attachment->getClientOriginalName(),
                    'mime_type' => $attachment->getMimeType() ?? 'application/pdf',
                    'size_bytes' => $attachment->getSize(),
                ]);
            }

            return $user;
        });
    }
}
