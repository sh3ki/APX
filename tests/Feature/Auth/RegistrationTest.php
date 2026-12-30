<?php

namespace Tests\Feature\Auth;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Laravel\Fortify\Features;
use Tests\TestCase;

class RegistrationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->skipUnlessFortifyHas(Features::registration());
    }

    public function test_registration_screen_can_be_rendered()
    {
        $response = $this->get(route('register'));

        $response->assertOk();
    }

    public function test_new_users_can_register()
    {
        $response = $this->post(route('register.store'), [
            'company_name' => 'Test Logistics Co.',
            'business_address' => '123 Test Street, Sta. Rosa, Laguna',
            'company_type' => 'Trucking Company',
            'contact_person' => 'Test User',
            'position' => 'Operations Manager',
            'email' => 'test@example.com',
            'username' => 'test-user',
            'mobile_number' => '0912 345 6789',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        $response->assertRedirect('/login?registered=1');
        $this->assertGuest();

        $this->assertDatabaseHas('users', [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'username' => 'test-user',
            'role' => 'client',
            'is_admin' => 0,
            'is_container_yard_admin' => 0,
            'is_active' => 0,
            'registration_status' => 'pending',
            'company_name' => 'Test Logistics Co.',
        ]);

        $user = \App\Models\User::where('email', 'test@example.com')->firstOrFail();
        $this->assertTrue(Hash::check('password', $user->password));
        $this->assertDatabaseHas('wallets', [
            'user_id' => $user->id,
            'balance' => 0,
            'currency' => 'PHP',
        ]);
    }
}
