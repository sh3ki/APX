<?php

use App\Http\Controllers\AdminPortalController;
use App\Http\Controllers\PublicSiteController;
use App\Http\Controllers\ClientDashboardController;
use App\Http\Controllers\YardAdminDashboardController;
use App\Http\Controllers\ClientWalletController;
use App\Http\Controllers\Settings\ProfileController;
use App\Http\Middleware\EnsureAdministrator;
use App\Http\Controllers\GoogleAuthController;
use Illuminate\Support\Facades\Route;

Route::controller(PublicSiteController::class)->group(function () {
    Route::get('/', 'home')->name('home');
    Route::get('/privacy-policy', 'privacy')->name('privacy');
    Route::get('/terms-of-use', 'terms')->name('terms');
    Route::post('/contact', 'submitInquiry')->name('contact.submit');
});

Route::get('/auth/google', [GoogleAuthController::class, 'redirect'])->name('google.redirect');
Route::get('/auth/google/callback', [GoogleAuthController::class, 'callback'])->name('google.callback');
Route::get('/username-availability', [PublicSiteController::class, 'checkUsername'])->name('username.availability');

Route::get('/my-bookings', ClientDashboardController::class)->middleware('auth')->name('dashboard');
Route::get('/my-wallet', ClientWalletController::class)->middleware('auth')->name('wallet');
Route::get('/my-account', [ProfileController::class, 'edit'])->middleware('auth')->name('client.account');
Route::patch('/my-account', [ProfileController::class, 'update'])->middleware('auth')->name('client.account.update');
Route::post('/client/bookings', [ClientDashboardController::class, 'storeBooking'])->middleware('auth')->name('client.bookings.store');
Route::prefix('admin')->name('admin.')->middleware(['auth', EnsureAdministrator::class])->controller(AdminPortalController::class)->group(function () {
    Route::get('/dashboard', 'dashboard')->name('dashboard');
    Route::get('/users', 'users')->name('users');
    Route::post('/users', 'storeUser')->name('users.store');
    Route::get('/users/{user}/edit', 'editUser')->name('users.edit');
    Route::patch('/users/{user}', 'updateUser')->name('users.update');
    Route::delete('/users/{user}', 'destroyUser')->name('users.destroy');
    Route::get('/container-yards', 'containerYards')->name('container-yards');
    Route::post('/container-yards', 'storeContainerYard')->name('container-yards.store');
    Route::patch('/container-yards/{containerYard}', 'updateContainerYard')->name('container-yards.update');
    Route::delete('/container-yards/{containerYard}', 'destroyContainerYard')->name('container-yards.destroy');
    Route::get('/registrations', 'registrations')->name('registrations');
    Route::patch('/registrations/{user}', 'updateRegistration')->name('registrations.update');
    Route::get('/inquiries', 'inquiries')->name('inquiries');
    Route::get('/inquiries/{inquiry}', 'inquiry')->name('inquiries.show');
    Route::patch('/inquiries/{inquiry}', 'updateInquiry')->name('inquiries.update');
});

Route::get('/{containerYardCode}/dashboard', YardAdminDashboardController::class)
    ->middleware(['auth', 'yard.admin'])
    ->where('containerYardCode', '[A-Za-z0-9_-]+')
    ->name('yard-admin.dashboard');
Route::prefix('/{containerYardCode}/shipping-lines')->middleware(['auth', 'yard.admin'])->where(['containerYardCode' => '[A-Za-z0-9_-]+'])->controller(YardAdminDashboardController::class)->group(function () {
    Route::get('/', 'shippingLines')->name('yard-admin.shipping-lines');
    Route::post('/', 'storeShippingLine')->name('yard-admin.shipping-lines.store');
    Route::patch('/{shippingLine}', 'updateShippingLine')->name('yard-admin.shipping-lines.update');
    Route::delete('/{shippingLine}', 'destroyShippingLine')->name('yard-admin.shipping-lines.destroy');
});

Route::get('/sitemap.xml', function () {
    $urls = [route('home'), route('privacy'), route('terms')];

    return response()->view('sitemap', ['urls' => $urls])->header('Content-Type', 'application/xml; charset=UTF-8');
})->name('sitemap');

Route::get('/robots.txt', fn () => response("User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: ".route('sitemap')."\n", 200, ['Content-Type' => 'text/plain; charset=UTF-8']))->name('robots');

Route::fallback(fn () => inertia('NotFound')->toResponse(request())->setStatusCode(404));
