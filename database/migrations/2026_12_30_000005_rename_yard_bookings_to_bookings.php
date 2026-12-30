<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('yard_bookings') && ! Schema::hasTable('bookings')) {
            Schema::rename('yard_bookings', 'bookings');
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('bookings') && ! Schema::hasTable('yard_bookings')) {
            Schema::rename('bookings', 'yard_bookings');
        }
    }
};
