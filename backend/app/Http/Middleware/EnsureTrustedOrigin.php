<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureTrustedOrigin
{
    public function handle(Request $request, Closure $next): Response
    {
        if (in_array($request->method(), ['GET', 'HEAD', 'OPTIONS'], true) || $request->bearerToken() !== null) {
            return $next($request);
        }

        $origin = $request->headers->get('Origin');

        if ($origin === null) {
            return response()->json(['message' => 'Origin no permitido.'], 403);
        }

        $parsedOrigin = parse_url($origin);

        if (
            ! is_array($parsedOrigin)
            || ! isset($parsedOrigin['scheme'], $parsedOrigin['host'])
            || ! in_array(strtolower($parsedOrigin['scheme']), ['http', 'https'], true)
        ) {
            return response()->json(['message' => 'Origin no permitido.'], 403);
        }

        $host = strtolower($parsedOrigin['host']);
        $port = $parsedOrigin['port'] ?? (strtolower($parsedOrigin['scheme']) === 'https' ? 443 : 80);
        $allowedOrigins = array_map(
            static fn (string $domain): string => strtolower(trim($domain)),
            config('sanctum.stateful', []),
        );

        if (! in_array($host, $allowedOrigins, true) && ! in_array($host.':'.$port, $allowedOrigins, true)) {
            return response()->json(['message' => 'Origin no permitido.'], 403);
        }

        return $next($request);
    }
}
