<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class UsuarioAdministradorMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        // auth:sanctum comprueba el token antes; aquí sólo comprobamos el rol.
        if ($request->user()?->rol !== 'administrador') {
            return response()->json([
                'message' => 'No tienes permiso para acceder a esta función.',
            ], 403);
        }

        return $next($request);
    }
}
