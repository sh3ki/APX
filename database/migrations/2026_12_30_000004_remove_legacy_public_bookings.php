<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /** Permanently remove the legacy public booking workflow. */
    public function up(): void
    {
        Schema::disableForeignKeyConstraints();
        Schema::dropIfExists('booking_status_histories');
        Schema::dropIfExists('booking_containers');
        Schema::dropIfExists('bookings');
        Schema::enableForeignKeyConstraints();
    }

    public function down(): void
    {
        // Irreversible by design: the legacy public booking data is permanently removed.
    }
};
