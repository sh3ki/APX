<?php

use App\Http\Controllers\AdminPortalController;
use App\Http\Controllers\PublicSiteController;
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

Route::prefix('admin')->name('admin.')->middleware(['auth', EnsureAdministrator::class])->controller(AdminPortalController::class)->group(function () {
    Route::get('/dashboard', 'dashboard')->name('dashboard');
    Route::get('/bookings', 'bookings')->name('bookings.index');
    Route::get('/bookings/export', 'exportBookings')->name('bookings.export');
    Route::get('/bookings/{booking}', 'showBooking')->name('bookings.show');
    Route::patch('/bookings/{booking}', 'updateBooking')->name('bookings.update');
    Route::get('/inquiries', 'inquiries')->name('inquiries.index');
    Route::get('/inquiries/{inquiry}', 'showInquiry')->name('inquiries.show');
    Route::patch('/inquiries/{inquiry}', 'updateInquiry')->name('inquiries.update');
    Route::get('/services', 'services')->name('services.index');
    Route::patch('/services/{service}', 'updateService')->name('services.update');
    Route::get('/settings', 'settings')->name('settings');
    Route::patch('/settings', 'updateSettings')->name('settings.update');
});

Route::get('/sitemap.xml', function () {
    $urls = [route('home'), route('privacy'), route('terms')];

    return response()->view('sitemap', ['urls' => $urls])->header('Content-Type', 'application/xml; charset=UTF-8');
})->name('sitemap');

Route::get('/robots.txt', fn () => response("User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: ".route('sitemap')."\n", 200, ['Content-Type' => 'text/plain; charset=UTF-8']))->name('robots');

Route::fallback(fn () => inertia('NotFound')->toResponse(request())->setStatusCode(404));
