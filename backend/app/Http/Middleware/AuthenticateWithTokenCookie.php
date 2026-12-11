<?php

namespace App\Http\Middleware;

use App\Support\AuthenticationCookie;
use Closure;
use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Symfony\Component\HttpFoundation\Response;

class AuthenticateWithTokenCookie
{
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->bearerToken() !== null) {
            return $next($request);
        }

        $encryptedToken = $request->cookie(AuthenticationCookie::name());

        if ($encryptedToken === null) {
            return $next($request);
        }

        if (! is_string($encryptedToken)) {
            return $next($request)->withCookie(AuthenticationCookie::forget());
        }

        try {
            $token = Crypt::decryptString($encryptedToken);
        } catch (DecryptException) {
            return $next($request)->withCookie(AuthenticationCookie::forget());
        }

        $request->headers->set('Authorization', 'Bearer '.$token);

        $response = $next($request);

        if ($request->routeIs('api.logout')) {
            return $response;
        }

        if ($response->getStatusCode() === 401) {
            return $response->withCookie(AuthenticationCookie::forget());
        }

        return $response->withCookie(AuthenticationCookie::make($token));
    }
}
