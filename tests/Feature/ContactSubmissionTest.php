<?php

namespace Tests\Feature;

use App\Models\ContactInquiry;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ContactSubmissionTest extends TestCase
{
    use RefreshDatabase;

    private function payload(): array
    {
        return ['full_name' => 'Alex Sample', 'company_name' => 'Sample Logistics', 'email' => 'alex@example.test', 'phone' => '+63 917 555 0100', 'inquiry_type' => 'Service Inquiry', 'message' => 'Please share information about container yard operations.', 'consent' => true, 'website' => ''];
    }

    public function test_valid_inquiries_are_stored_with_a_new_reference(): void
    {
        $this->from('/contact')->post('/contact', $this->payload())->assertRedirect('/contact')->assertSessionHas('inquirySuccess');
        $inquiry = ContactInquiry::firstOrFail();
        $this->assertMatchesRegularExpression('/^INQ-\d{8}-[A-Z0-9]{8}$/', $inquiry->reference_number);
        $this->assertSame('New', $inquiry->status);
    }

    public function test_invalid_emails_and_missing_consent_are_rejected(): void
    {
        $payload = $this->payload();
        $payload['email'] = 'not-an-email';
        $payload['consent'] = false;
        $this->post('/contact', $payload)->assertSessionHasErrors(['email', 'consent']);
        $this->assertDatabaseCount('contact_inquiries', 0);
    }
}
