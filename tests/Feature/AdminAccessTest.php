<?php

namespace Tests\Feature;

use App\Models\Booking;
use App\Models\Service;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Tests\TestCase;

class AdminAccessTest extends TestCase
{
    use RefreshDatabase;

    public function test_unauthenticated_visitors_cannot_open_the_operations_portal(): void
    {
        $this->get('/admin/dashboard')->assertRedirect('/admin/login');
        $this->assertDatabaseCount('users', 0);
    }

    public function test_non_admin_users_cannot_open_restricted_routes(): void
    {
        $staff = User::factory()->create(['role' => 'operations_staff', 'is_active' => true]);
        $this->actingAs($staff)->get('/admin/dashboard')->assertForbidden();
    }

    public function test_administrators_can_review_and_transition_booking_status(): void
    {
        $admin = User::factory()->create(['role' => 'admin', 'is_active' => true, 'email_verified_at' => now()]);
        $service = Service::create(['name' => 'Container Handling', 'slug' => Str::uuid(), 'short_description' => 'Handling', 'description' => 'Handling', 'icon' => 'container', 'is_active' => true, 'display_order' => 1]);
        $booking = Booking::create([
            'reference_number' => 'CARGOSPACE-'.now()->format('Ymd').'-'.Str::upper(Str::random(8)), 'submission_key' => Str::uuid(),
            'service_id' => $service->id, 'operation_type' => 'Yard handling', 'container_count' => 1, 'truck_arrangement' => 'apx',
            'company_name' => 'Sample Logistics', 'contact_person' => 'Alex Sample', 'email' => 'alex@example.test', 'phone' => '+63 917 555 0100', 'status' => 'Pending', 'consent_at' => now(),
        ]);

        $this->actingAs($admin)->get('/admin/bookings/'.$booking->id)->assertOk()->assertInertia(fn ($page) => $page->component('admin/BookingDetail'));
        $this->actingAs($admin)->patch('/admin/bookings/'.$booking->id, ['status' => 'Under Review', 'notes' => 'Request reviewed.'])->assertSessionHasNoErrors();
        $this->assertDatabaseHas('bookings', ['id' => $booking->id, 'status' => 'Under Review']);
        $this->assertDatabaseHas('booking_status_histories', ['booking_id' => $booking->id, 'previous_status' => 'Pending', 'new_status' => 'Under Review', 'changed_by' => $admin->id]);
        $this->actingAs($admin)->patch('/admin/bookings/'.$booking->id, ['status' => 'Completed'])->assertUnprocessable();
    }
}
