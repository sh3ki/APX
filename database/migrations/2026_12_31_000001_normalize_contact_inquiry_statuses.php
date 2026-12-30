<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        // Keep legacy records usable while moving the inquiry workflow to the
        // statuses shown in the operations portal.
        DB::table('contact_inquiries')->where('status', 'Reviewed')->update(['status' => 'To Follow']);
        DB::table('contact_inquiries')->where('status', 'Responded')->update(['status' => 'Replied']);
        DB::table('contact_inquiries')->where('status', 'Archived')->update(['status' => 'Completed']);
        DB::table('contact_inquiries')->whereNull('status')->update(['status' => 'New']);
    }

    public function down(): void
    {
        DB::table('contact_inquiries')->where('status', 'To Follow')->update(['status' => 'Reviewed']);
        DB::table('contact_inquiries')->where('status', 'Replied')->update(['status' => 'Responded']);
        DB::table('contact_inquiries')->where('status', 'Completed')->update(['status' => 'Archived']);
    }
};
