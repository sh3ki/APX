<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('username', 40)->nullable()->unique()->after('email');
            $table->string('company_name', 180)->nullable()->after('name');
            $table->text('business_address')->nullable()->after('company_name');
            $table->string('company_type', 80)->nullable()->after('business_address');
            $table->string('contact_person', 180)->nullable()->after('company_type');
            $table->string('position', 120)->nullable()->after('contact_person');
            $table->string('mobile_number', 30)->nullable()->after('position');
            $table->string('registration_status', 24)->default('approved')->after('mobile_number')->index();
            $table->string('role', 32)->default('client')->change();
        });

        Schema::create('registration_attachments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('file_path', 500);
            $table->string('original_name', 255);
            $table->string('mime_type', 120);
            $table->unsignedBigInteger('size_bytes');
            $table->timestamps();
            $table->index('user_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('registration_attachments');

        Schema::table('users', function (Blueprint $table) {
            $table->dropIndex(['registration_status']);
            $table->dropUnique(['username']);
            $table->dropColumn(['username', 'company_name', 'business_address', 'company_type', 'contact_person', 'position', 'mobile_number', 'registration_status']);
            $table->string('role')->default('operations_staff')->change();
        });
    }
};
