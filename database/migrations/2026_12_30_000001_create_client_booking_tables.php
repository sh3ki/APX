<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Clean up a partial retry if a previous deployment stopped during table creation.
        Schema::disableForeignKeyConstraints();
        foreach (['yard_bookings', 'container_yard_booking_slots', 'container_yard_operating_hours', 'wallets', 'affiliations', 'container_types', 'shipping_lines', 'container_yards'] as $table) {
            Schema::dropIfExists($table);
        }
        Schema::enableForeignKeyConstraints();

        Schema::create('container_yards', function (Blueprint $table) {
            $table->id();
            $table->string('name', 160);
            $table->string('code', 40)->unique();
            $table->text('description')->nullable();
            $table->boolean('is_active')->default(true)->index();
            $table->timestamps();
        });

        Schema::create('shipping_lines', function (Blueprint $table) {
            $table->id();
            $table->string('name', 160);
            $table->string('code', 40)->unique();
            $table->text('description')->nullable();
            $table->boolean('is_active')->default(true)->index();
            $table->timestamps();
        });

        Schema::create('container_types', function (Blueprint $table) {
            $table->id();
            $table->string('name', 120);
            $table->string('code', 40)->unique();
            $table->string('size', 40);
            $table->string('type', 80);
            $table->boolean('is_active')->default(true)->index();
            $table->timestamps();
        });

        Schema::create('affiliations', function (Blueprint $table) {
            $table->id();
            $table->string('name', 160);
            $table->string('code', 40)->unique();
            $table->text('description')->nullable();
            $table->boolean('is_active')->default(true)->index();
            $table->timestamps();
        });

        Schema::create('wallets', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->decimal('balance', 14, 2)->default(0);
            $table->string('currency', 3)->default('PHP');
            $table->timestamps();
        });

        DB::table('users')->select('id')->eachById(function (object $user): void {
            DB::table('wallets')->insert([
                'user_id' => $user->id,
                'balance' => 0,
                'currency' => 'PHP',
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        });

        Schema::create('container_yard_operating_hours', function (Blueprint $table) {
            $table->id();
            $table->foreignId('container_yard_id')->constrained()->cascadeOnDelete();
            $table->unsignedTinyInteger('day_of_week');
            $table->time('opens_at')->nullable();
            $table->time('closes_at')->nullable();
            $table->boolean('is_closed')->default(false);
            $table->timestamps();
            $table->unique(['container_yard_id', 'day_of_week'], 'yard_hours_day_unique');
        });

        Schema::create('container_yard_booking_slots', function (Blueprint $table) {
            $table->id();
            $table->foreignId('container_yard_id')->constrained()->cascadeOnDelete();
            $table->date('booking_date');
            $table->string('time_slot', 8);
            $table->unsignedInteger('capacity')->default(1);
            $table->unsignedInteger('reserved_count')->default(0);
            $table->boolean('is_available')->default(true)->index();
            $table->timestamps();
            $table->unique(['container_yard_id', 'booking_date', 'time_slot'], 'yard_slot_unique');
            $table->index(['container_yard_id', 'booking_date'], 'yard_slot_date_index');
        });

        Schema::create('yard_bookings', function (Blueprint $table) {
            $table->id();
            $table->string('reference_number', 40)->unique();
            $table->foreignId('user_id')->constrained()->restrictOnDelete();
            $table->foreignId('container_yard_id')->constrained()->restrictOnDelete();
            $table->string('transaction_type', 24);
            $table->foreignId('shipping_line_id')->constrained()->restrictOnDelete();
            $table->foreignId('container_type_id')->constrained()->restrictOnDelete();
            $table->foreignId('booking_slot_id')->constrained('container_yard_booking_slots')->restrictOnDelete();
            $table->char('container_number', 11);
            $table->boolean('is_empty');
            $table->string('truck_plate_number', 32);
            $table->foreignId('affiliation_id')->constrained()->restrictOnDelete();
            $table->text('client_notes')->nullable();
            $table->string('status', 24)->default('pending')->index();
            $table->timestamps();
            $table->index(['user_id', 'status']);
        });

        Schema::table('users', function (Blueprint $table) {
            $table->boolean('is_container_yard_admin')->default(false)->after('is_active');
            $table->foreignId('container_yard_id')->nullable()->after('is_container_yard_admin')->constrained()->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropForeign(['container_yard_id']);
            $table->dropColumn(['container_yard_id', 'is_container_yard_admin']);
        });
        Schema::dropIfExists('yard_bookings');
        Schema::dropIfExists('container_yard_booking_slots');
        Schema::dropIfExists('container_yard_operating_hours');
        Schema::dropIfExists('wallets');
        Schema::dropIfExists('affiliations');
        Schema::dropIfExists('container_types');
        Schema::dropIfExists('shipping_lines');
        Schema::dropIfExists('container_yards');
    }
};
