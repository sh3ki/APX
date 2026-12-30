<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('users')->select('id')->eachById(function (object $user): void {
            DB::table('wallets')->insertOrIgnore([
                'user_id' => $user->id,
                'balance' => 0,
                'currency' => 'PHP',
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        });
    }

    public function down(): void
    {
        // Wallet rows are user data; leave them intact on rollback.
    }
};
