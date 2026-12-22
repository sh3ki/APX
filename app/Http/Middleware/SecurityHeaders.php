<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SecurityHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        /** @var Response $response */
        $response = $next($request);
        $response->headers->set('X-Content-Type-Options', 'nosniff');
        $response->headers->set('X-Frame-Options', 'DENY');
        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $response->headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

        $viteDevOrigin = app()->environment('local') ? ' http://127.0.0.1:5173' : '';
        $imagePolicy = "'self' data: blob:{$viteDevOrigin}";
        $scriptPolicy = "'self'".($viteDevOrigin ? " 'unsafe-inline'{$viteDevOrigin}" : '');
        $fontPolicy = "'self' data:{$viteDevOrigin}";
        $stylePolicy = "'self' 'unsafe-inline'{$viteDevOrigin}";
        $connectPolicy = "'self'{$viteDevOrigin}".($viteDevOrigin ? ' ws://127.0.0.1:5173' : '');
        $framePolicy = "'self' https://www.openstreetmap.org";

        $response->headers->set(
            'Content-Security-Policy',
            "default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; frame-src {$framePolicy}; object-src 'none'; img-src {$imagePolicy}; font-src {$fontPolicy}; style-src {$stylePolicy}; script-src {$scriptPolicy}; connect-src {$connectPolicy}; worker-src 'self' blob:"
        );

        if ($request->isSecure()) {
            $response->headers->set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
        }

        return $response;
    }
}
