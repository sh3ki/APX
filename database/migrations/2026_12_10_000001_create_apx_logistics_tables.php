<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('role')->default('operations_staff')->after('password');
            $table->boolean('is_active')->default(true)->after('role');
        });

        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('name', 140);
            $table->string('slug', 160)->unique();
            $table->string('short_description', 255);
            $table->text('description');
            $table->string('image_path', 255)->nullable();
            $table->string('icon', 64)->default('container');
            $table->boolean('is_active')->default(true)->index();
            $table->unsignedSmallInteger('display_order')->default(0);
            $table->timestamps();
        });

        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('reference_number', 40)->unique();
            $table->foreignId('service_id')->constrained()->restrictOnDelete();
            $table->string('operation_type', 80);
            $table->text('description')->nullable();
            $table->text('special_requirements')->nullable();
            $table->unsignedSmallInteger('container_count')->default(1);
            $table->string('container_size', 40)->nullable();
            $table->string('container_type', 80)->nullable();
            $table->string('cargo_type', 100)->nullable();
            $table->string('origin_location', 180)->nullable();
            $table->text('origin_address')->nullable();
            $table->string('destination_location', 180)->nullable();
            $table->text('destination_address')->nullable();
            $table->string('truck_arrangement', 40);
            $table->string('truck_type', 80)->nullable();
            $table->unsignedSmallInteger('truck_count')->nullable();
            $table->string('haul_type', 80)->nullable();
            $table->string('plate_number', 32)->nullable();
            $table->string('hauler', 160)->nullable();
            $table->string('driver_name', 160)->nullable();
            $table->string('driver_contact_number', 40)->nullable();
            $table->date('requested_date')->nullable()->index();
            $table->string('preferred_time_window', 60)->nullable();
            $table->string('estimated_duration', 60)->nullable();
            $table->dateTime('scheduled_at')->nullable();
            $table->string('company_name', 180);
            $table->string('contact_person', 160);
            $table->string('email', 254);
            $table->string('phone', 40);
            $table->text('remarks')->nullable();
            $table->string('status', 40)->default('Pending')->index();
            $table->timestamp('consent_at');
            $table->timestamps();
            $table->index(['service_id', 'status']);
            $table->index(['status', 'created_at']);
        });

        Schema::create('booking_containers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('booking_id')->constrained()->cascadeOnDelete();
            $table->string('container_number', 20)->nullable();
            $table->string('size', 40)->nullable();
            $table->string('type', 80)->nullable();
            $table->timestamps();
        });

        Schema::create('booking_status_histories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('booking_id')->constrained()->cascadeOnDelete();
            $table->foreignId('changed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->string('previous_status', 40)->nullable();
            $table->string('new_status', 40);
            $table->text('notes')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->index(['booking_id', 'created_at']);
        });

        Schema::create('contact_inquiries', function (Blueprint $table) {
            $table->id();
            $table->string('reference_number', 40)->unique();
            $table->string('full_name', 160);
            $table->string('company_name', 180)->nullable();
            $table->string('email', 254);
            $table->string('phone', 40);
            $table->string('inquiry_type', 80);
            $table->text('message');
            $table->string('status', 40)->default('New')->index();
            $table->timestamp('consent_at');
            $table->foreignId('assigned_to')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('replied_at')->nullable();
            $table->timestamps();
            $table->index(['status', 'created_at']);
        });

        Schema::create('company_settings', function (Blueprint $table) {
            $table->id();
            $table->string('key', 100)->unique();
            $table->text('value')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('company_settings');
        Schema::dropIfExists('contact_inquiries');
        Schema::dropIfExists('booking_status_histories');
        Schema::dropIfExists('booking_containers');
        Schema::dropIfExists('bookings');
        Schema::dropIfExists('services');
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['role', 'is_active']);
        });
    }
};
