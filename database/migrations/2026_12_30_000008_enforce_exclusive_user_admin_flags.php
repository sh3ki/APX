<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        // Keep the two elevated roles mutually exclusive at the database level too.
        if (DB::getDriverName() === 'mysql') {
            DB::statement(
                'ALTER TABLE `users` ADD CONSTRAINT `users_admin_flags_exclusive` CHECK (`is_admin` = 0 OR `is_container_yard_admin` = 0)'
            );
        }
    }

    public function down(): void
    {
        if (DB::getDriverName() === 'mysql') {
            DB::statement('ALTER TABLE `users` DROP CHECK `users_admin_flags_exclusive`');
        }
    }
};
