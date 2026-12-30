<?php

namespace App\Http\Controllers;

use App\Models\ContainerYard;
use Inertia\Inertia;
use Inertia\Response;

class YardAdminDashboardController extends Controller
{
    public function __invoke(string $containerYardCode): Response
    {
        $yard = ContainerYard::where('code', $containerYardCode)->where('is_active', true)->firstOrFail();

        return Inertia::render('yard-admin/Dashboard', ['yard' => $yard]);
    }
}
