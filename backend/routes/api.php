<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Middleware\AuthenticateWithTokenCookie;
use App\Http\Middleware\EnsureTrustedOrigin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/login', [AuthController::class, 'login'])
    ->middleware([EnsureTrustedOrigin::class, 'throttle:6,1']);

Route::middleware([
    EnsureTrustedOrigin::class,
    AuthenticateWithTokenCookie::class,
    'auth:sanctum',
])->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::post('/logout', [AuthController::class, 'logout'])->name('api.logout');
    Route::post('/contacts', [ContactController::class, 'store']);
});
