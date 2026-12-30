<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class AdminPortalController extends Controller
{
    public function dashboard()
    {
        return Inertia::render('admin/Dashboard');
    }
}
