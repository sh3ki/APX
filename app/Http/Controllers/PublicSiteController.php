<?php

namespace App\Http\Controllers;

use App\Models\CompanySetting;
use Inertia\Inertia;
use Inertia\Response;

class PublicSiteController extends Controller
{
    private function company(): array
    {
        $settings = CompanySetting::publicValues();
        unset($settings['notification_email']);

        return $settings;
    }

    public function home(): Response
    {
        return Inertia::render('Home', ['company' => $this->company()]);
    }

    public function privacy(): Response
    {
        return Inertia::render('Legal', ['kind' => 'Privacy Policy', 'company' => $this->company()]);
    }

    public function terms(): Response
    {
        return Inertia::render('Legal', ['kind' => 'Terms of Use', 'company' => $this->company()]);
    }
}
