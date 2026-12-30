<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('users')
            ->where('registration_status', 'active')
            ->update(['registration_status' => 'approved']);

        Schema::table('users', function (Blueprint $table) {
            $table->string('registration_status', 24)->default('approved')->change();
        });
    }

    public function down(): void
    {
        DB::table('users')
            ->where('registration_status', 'approved')
            ->update(['registration_status' => 'active']);

        Schema::table('users', function (Blueprint $table) {
            $table->string('registration_status', 24)->default('pending')->change();
        });
    }
};
