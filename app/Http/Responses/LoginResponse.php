<?php

namespace App\Http\Responses;

use Laravel\Fortify\Contracts\LoginResponse as LoginResponseContract;
use Symfony\Component\HttpFoundation\Response;

class LoginResponse implements LoginResponseContract
{
    public function toResponse($request): Response
    {
        $user = $request->user();
        if ($user->isContainerYardAdministrator() && $user->containerYard) {
            return redirect('/'.$user->containerYard->code.'/dashboard');
        }
        if ($user->isAdministrator()) {
            return redirect('/admin/dashboard');
        }
        return redirect('/my-bookings');
    }
}
