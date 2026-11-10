<?php

namespace App\Http\Controllers;

use App\Models\Instalacion;
use Illuminate\Http\Request;

class InstalacionController extends Controller
{
    /**Almacenar una nueva instalación en la base de datos. */
    public function registrarInstalacion(Request $request)
    {
        $validated = $request->validate([
            'zona' => 'required|string|max:255',
            'capacidadMax' => 'required|integer|min:1',
            'animalesAlojados' => 'sometimes|integer|min:0',
            'estadoLimpieza' => 'nullable|string|max:255',
            'estadoManteniemiento' => 'nullable|string|max:255',
            'observaciones' => 'nullable|string',
            'fechaUltimaLimpieza' => 'nullable|date',
            'fechaProximaLimpieza' => 'nullable|date',
        ]);

        $validated['animalesAlojados'] = $validated['animalesAlojados'] ?? 0;

        if ($validated['animalesAlojados'] > $validated['capacidadMax']) {
            return response()->json([
                'message' => 'La cantidad de animales alojados no puede superar la capacidad máxima.',
                'errors' => [
                    'animalesAlojados' => ['La cantidad de animales alojados no puede superar la capacidad máxima.'],
                ],
            ], 422);
        }

        $instalacion = Instalacion::create($validated);

        return response()->json([
            'data' => $instalacion,
            'message' => '¡Instalación creada con éxito!',
        ], 201);
    }

    public function superarCapacidad(Request $request)
    {
        $validated = $request->validate([
            'id' => 'required|integer|exists:instalaciones,id',
            'animalesAlojados' => 'required|integer|min:0',
        ]);

        $instalacion = Instalacion::findOrFail($validated['id']);

        if ($validated['animalesAlojados'] > $instalacion->capacidadMax) {
            return response()->json([
                'message' => '¡La cantidad de animales alojados supera la capacidad máxima!',
                'capacidadMax' => $instalacion->capacidadMax,
            ], 400);
        }

        return response()->json([
            'message' => '¡La cantidad de animales alojados está dentro de la capacidad máxima!',
            'capacidadMax' => $instalacion->capacidadMax,
        ], 200);
    }

    public function planoInstalaciones()
    {
        $instalaciones = Instalacion::all();

        return response()->json([
            'data' => $instalaciones,
            'message' => '¡Listado de instalaciones obtenido con éxito!',
        ], 200);
    }
}
