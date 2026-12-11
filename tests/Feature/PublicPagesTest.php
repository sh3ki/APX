<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PublicPagesTest extends TestCase
{
    use RefreshDatabase;

    public function test_all_public_pages_load(): void
    {
        foreach ([
            '/' => 'Home', '/about' => 'About', '/services' => 'Services',
            '/booking' => 'Booking', '/contact' => 'Contact',
            '/privacy-policy' => 'Legal', '/terms-of-use' => 'Legal',
        ] as $path => $component) {
            $this->get($path)->assertOk()->assertInertia(fn ($page) => $page->component($component));
        }
    }

    public function test_missing_pages_use_the_custom_404(): void
    {
        $this->get('/not-a-real-page')->assertNotFound()->assertInertia(fn ($page) => $page->component('NotFound'));
    }

    public function test_public_pages_send_security_headers(): void
    {
        $this->get('/')->assertOk()
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('X-Frame-Options', 'DENY')
            ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
            ->assertHeader('Content-Security-Policy');
    }

    public function test_search_and_indexing_routes_are_available(): void
    {
        $this->get('/sitemap.xml')->assertOk()->assertHeader('content-type', 'application/xml; charset=UTF-8');
        $this->get('/robots.txt')->assertOk()->assertSee('Disallow: /admin/');
    }
}
