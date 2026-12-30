<?php

namespace App\Http\Controllers;

use App\Models\Wallet;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ClientWalletController extends Controller
{
    public function __invoke(Request $request): Response
    {
        return Inertia::render('client/Wallet', [
            'wallet' => Wallet::firstOrCreate(['user_id' => $request->user()->id], ['balance' => 0, 'currency' => 'PHP']),
        ]);
    }
}
