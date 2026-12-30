<?php

namespace App\Http\Middleware;

use App\Models\ContainerYard;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureContainerYardAdministrator
{
    public function handle(Request $request, Closure $next, ?string $containerYardCode = null): Response
    {
        $containerYardCode ??= (string) $request->route('containerYardCode');
        $yard = ContainerYard::where('code', $containerYardCode)->where('is_active', true)->firstOrFail();
        abort_unless($request->user()?->isContainerYardAdministrator(), 403);
        abort_unless((int) $request->user()->container_yard_id === (int) $yard->id, 403);

        $request->attributes->set('containerYard', $yard);

        return $next($request);
    }
}
