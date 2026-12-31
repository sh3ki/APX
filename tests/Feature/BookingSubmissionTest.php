<?php

namespace Tests\Feature;

use App\Models\Booking;
use App\Models\Service;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Tests\TestCase;

class BookingSubmissionTest extends TestCase
{
    use RefreshDatabase;

    private function service(bool $active = true): Service
    {
        return Service::create(['name' => 'Container Handling', 'slug' => Str::uuid(), 'short_description' => 'Container handling', 'description' => 'Handling support', 'icon' => 'container', 'is_active' => $active, 'display_order' => 1]);
    }

    private function bookingPayload(Service $service): array
    {
        return [
            'service_id' => $service->id, 'submission_key' => (string) Str::uuid(),
            'operation_type' => 'Yard handling', 'container_count' => 1, 'truck_arrangement' => 'apx',
            'requested_date' => now('Asia/Manila')->addDay()->toDateString(),
            'preferred_time_window' => 'Morning (8:00 AM–12:00 PM)',
            'company_name' => 'Sample Logistics Company', 'contact_person' => 'Alex Sample',
            'email' => 'alex@example.test', 'phone' => '+63 917 555 0100', 'consent' => true,
            'container_numbers' => [], 'website' => '',
        ];
    }

    public function test_valid_requests_are_persisted_with_unique_pending_references(): void
    {
        $service = $this->service();
        $payload = $this->bookingPayload($service);

        $this->from('/booking')->post('/booking', $payload)->assertRedirect('/booking')->assertSessionHas('bookingSuccess');
        $this->assertDatabaseHas('bookings', ['service_id' => $service->id, 'email' => 'alex@example.test', 'status' => 'Pending']);
        $booking = Booking::firstOrFail();
        $this->assertMatchesRegularExpression('/^CARGOSPACE-\d{8}-[A-Z0-9]{8}$/', $booking->reference_number);
        $this->assertDatabaseHas('booking_status_histories', ['booking_id' => $booking->id, 'new_status' => 'Pending']);
    }

    public function test_duplicate_submission_key_returns_the_original_booking(): void
    {
        $service = $this->service();
        $payload = $this->bookingPayload($service);
        $this->post('/booking', $payload)->assertSessionHas('bookingSuccess');
        $firstReference = Booking::firstOrFail()->reference_number;
        $this->post('/booking', $payload)->assertSessionHas('bookingSuccess');
        $this->assertDatabaseCount('bookings', 1);
        $this->assertDatabaseHas('bookings', ['reference_number' => $firstReference]);
    }

    public function test_inactive_services_and_missing_contact_data_are_rejected(): void
    {
        $inactive = $this->service(false);
        $this->post('/booking', $this->bookingPayload($inactive))->assertSessionHasErrors('service_id');
        $this->assertDatabaseCount('bookings', 0);

        $active = $this->service();
        $payload = $this->bookingPayload($active);
        unset($payload['email']);
        $this->post('/booking', $payload)->assertSessionHasErrors('email');
        $this->assertDatabaseCount('bookings', 0);
    }

    public function test_destination_is_required_for_delivery_operations(): void
    {
        $payload = $this->bookingPayload($this->service());
        $payload['operation_type'] = 'Delivery';
        $payload['origin_location'] = 'Port yard';
        $this->post('/booking', $payload)->assertSessionHasErrors('destination_location');
        $this->assertDatabaseCount('bookings', 0);
    }
}
