<?php

namespace App\Support;

use Illuminate\Support\Facades\Cookie;
use Illuminate\Support\Facades\Crypt;
use Symfony\Component\HttpFoundation\Cookie as SymfonyCookie;

final class AuthenticationCookie
{
    private const LIFETIME_MINUTES = 60 * 24 * 365 * 5;

    public static function name(): string
    {
        return (string) config('auth.token_cookie');
    }

    public static function make(string $token): SymfonyCookie
    {
        return Cookie::make(
            self::name(),
            Crypt::encryptString($token),
            self::LIFETIME_MINUTES,
            config('session.path'),
            config('session.domain'),
            config('session.secure') ?? app()->environment('production'),
            true,
            false,
            config('session.same_site', 'lax'),
        );
    }

    public static function forget(): SymfonyCookie
    {
        return Cookie::forget(
            self::name(),
            config('session.path'),
            config('session.domain'),
        );
    }
}
