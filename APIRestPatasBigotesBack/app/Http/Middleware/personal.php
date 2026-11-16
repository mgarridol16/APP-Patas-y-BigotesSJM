<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class personal
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user && ($user->rol === 'admin' || $user->rol === 'veterinario' || $user->rol === 'personal' || $user->tokenCan('admin') || $user->tokenCan('veterinario') || $user->tokenCan('personal'))) {
            return $next($request);
        }

        return response()->json(["success"=>false, "message" => "Unauthorised"],403);

    }
}
