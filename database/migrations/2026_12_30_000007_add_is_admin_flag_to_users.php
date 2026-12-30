<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->boolean('is_admin')->default(false)->after('is_active');
        });

        DB::table('users')->where('role', 'admin')->update(['is_admin' => true, 'is_container_yard_admin' => false]);
        DB::table('users')->where('role', 'yard_admin')->update(['is_admin' => false, 'is_container_yard_admin' => true]);
        DB::table('users')->where('is_admin', false)->where('is_container_yard_admin', false)->update(['role' => 'client']);
    }

    public function down(): void
    {
        Schema::table('users', fn (Blueprint $table) => $table->dropColumn('is_admin'));
    }
};
