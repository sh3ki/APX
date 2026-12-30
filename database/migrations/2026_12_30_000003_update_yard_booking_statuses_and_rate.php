<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('yard_bookings', function (Blueprint $table) {
            $table->decimal('rate', 14, 2)->default(0)->after('client_notes');
            $table->string('status', 24)->default('active')->change();
        });

        DB::table('yard_bookings')->where('status', 'pending')->update(['status' => 'active']);
    }

    public function down(): void
    {
        Schema::table('yard_bookings', function (Blueprint $table) {
            $table->dropColumn('rate');
            $table->string('status', 24)->default('pending')->change();
        });
    }
};
