<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\ContactTypeController;
use App\Http\Controllers\Api\UserController;
use App\Http\Middleware\AuthenticateWithTokenCookie;
use App\Http\Middleware\EnsureTrustedOrigin;
use App\Models\User;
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
        return $request->user()->load('role');
    });

    Route::post('/logout', [AuthController::class, 'logout'])->name('api.logout');
    Route::get('/users', [UserController::class, 'index'])->can('viewAny', User::class);
    Route::post('/users', [UserController::class, 'store'])->can('create', User::class);
    Route::get('/contact-types', [ContactTypeController::class, 'index']);
    Route::get('/contacts', [ContactController::class, 'index']);
    Route::get('/contacts/{id}', [ContactController::class, 'show'])->whereNumber('id');
    Route::post('/contacts', [ContactController::class, 'store']);
    Route::post('/contacts/{id}/photo', [ContactController::class, 'uploadPhoto'])->whereNumber('id');
    Route::patch('/contacts/{id}', [ContactController::class, 'update'])->whereNumber('id');
    Route::patch('/contacts/{id}/activate', [ContactController::class, 'activate'])->whereNumber('id');
    Route::delete('/contacts/{id}', [ContactController::class, 'deactivate'])->whereNumber('id');
    Route::delete('/contacts/{id}/permanent', [ContactController::class, 'forceDelete'])->whereNumber('id');
});
