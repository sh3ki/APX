<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class CreateApAdministrator extends Command
{
    protected $signature = 'apx:admin:create {email : Administrator email} {name : Administrator name}';

    protected $description = 'Create or promote an administrator account without enabling public registration.';

    public function handle(): int
    {
        $email = strtolower($this->argument('email'));
        $name = $this->argument('name');
        $password = $this->secret('Choose an administrator password (minimum 12 characters)');
        if (strlen((string) $password) < 12) {
            $this->error('The password must contain at least 12 characters.');

            return self::FAILURE;
        }

        $user = User::updateOrCreate(['email' => $email], ['name' => $name, 'password' => Hash::make($password), 'role' => 'admin', 'is_admin' => true, 'is_container_yard_admin' => false, 'is_active' => true, 'email_verified_at' => now()]);
        $this->info("Administrator account ready: {$user->email}");

        return self::SUCCESS;
    }
}
