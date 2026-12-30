<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('shipping_lines', function (Blueprint $table) {
            $table->foreignId('container_yard_id')->nullable()->after('id')->constrained('container_yards')->nullOnDelete();
            $table->index(['container_yard_id', 'is_active'], 'shipping_lines_yard_active_index');
        });
    }

    public function down(): void
    {
        Schema::table('shipping_lines', function (Blueprint $table) {
            $table->dropIndex('shipping_lines_yard_active_index');
            $table->dropConstrainedForeignId('container_yard_id');
        });
    }
};
