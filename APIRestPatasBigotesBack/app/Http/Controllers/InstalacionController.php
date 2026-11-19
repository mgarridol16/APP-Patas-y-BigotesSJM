<?php

namespace App\Http\Controllers;

use App\Models\Instalacion;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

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

    public function editarInstalacion(Request $request, int $id)
    {
        $instalacion = Instalacion::findOrFail($id);

        $validated = $request->validate([
            'zona' => 'sometimes|required|string|max:255',
            'capacidadMax' => 'sometimes|required|integer|min:1',
            'animalesAlojados' => 'sometimes|required|integer|min:0',
            'activa' => 'sometimes|required|boolean',
            'estadoLimpieza' => 'sometimes|nullable|string|max:255',
            'estadoManteniemiento' => 'sometimes|nullable|string|max:255',
            'observaciones' => 'sometimes|nullable|string',
            'fechaUltimaLimpieza' => 'sometimes|nullable|date',
            'fechaProximaLimpieza' => 'sometimes|nullable|date',
        ]);

        $capacidadMaxima = $validated['capacidadMax'] ?? $instalacion->capacidadMax;
        $animalesAlojados = $validated['animalesAlojados'] ?? $instalacion->animalesAlojados;

        if ($animalesAlojados > $capacidadMaxima) {
            return response()->json([
                'message' => 'La cantidad de animales alojados no puede superar la capacidad máxima.',
                'errors' => [
                    'animalesAlojados' => ['La cantidad de animales alojados no puede superar la capacidad máxima.'],
                ],
            ], 422);
        }

        $instalacion->update($validated);

        return response()->json([
            'data' => $instalacion->fresh(),
            'message' => 'Instalación actualizada con éxito.',
        ], 200);
    }

    public function eliminarInstalacion(int $id)
    {
        $instalacion = Instalacion::findOrFail($id);
        $instalacion->delete();

        return response()->json([
            'message' => 'Instalación eliminada con éxito.',
        ], 200);
    }

    public function consultarCapacidad(Request $request)
    {
        $validated = $request->validate([
            'id' => 'required|integer|exists:instalaciones,id',
        ]);

        $instalacion = Instalacion::findOrFail($validated['id']);

        return response()->json([
            'message' => 'Capacidad de la instalación consultada con éxito.',
            'animalesAlojados' => $instalacion->animalesAlojados,
            'capacidadMax' => $instalacion->capacidadMax,
            'espaciosDisponibles' => $instalacion->capacidadMax - $instalacion->animalesAlojados,
        ], 200);
    }
    
    public function desactivarInstalacion(Request $request)
    {
        $validated = $request->validate([
            'id' => 'required|integer|exists:instalaciones,id',
        ]);

        $instalacion = Instalacion::findOrFail($validated['id']);
        $instalacion->update(['activa' => false]);

        return response()->json([
            'message' => 'Instalación desactivada con éxito.',
        ], 200);
    }

    
    public function comprobarCompatibilidad(Request $request)
    {
        $validated = $request->validate([
            'id' => 'required|integer|exists:instalaciones,id',
            'zona' => 'required|string',
        ]);

        $instalacion = Instalacion::findOrFail($validated['id']);
        if (!$instalacion->activa) {
            return response()->json([
                'message' => 'La instalación está desactivada y no se pueden alojar animales.',
                'errors' => [
                    'id' => ['La instalación está desactivada.'],
                ],
            ], 422);
        }

        $zonaSolicitada = Str::lower(Str::ascii(trim($validated['zona'])));
        $zona = Str::lower(Str::ascii(trim($instalacion->zona)));

        if ($zonaSolicitada !== $zona) {
            return response()->json([
                'message' => 'La zona solicitada no coincide con la zona de la instalación.',
                'errors' => [
                    'zona' => ['La zona solicitada no coincide con la zona de la instalación.'],
                ],
            ], 422);
        }

        $estadoMantenimiento = Str::lower(Str::ascii(trim($instalacion->estadoManteniemiento ?? '')));

        if ($estadoMantenimiento === 'revision') {
            return response()->json([
                'message' => 'La instalación está en revisión y no se pueden alojar animales.',
                'errors' => [
                    'estadoManteniemiento' => ['La instalación está en revisión.'],
                ],
            ], 422);
        }

        $animalesAgregados = Instalacion::query()
            ->whereKey($instalacion->id)
            ->where('activa', true)
            ->whereColumn('animalesAlojados', '<', 'capacidadMax')
            ->increment('animalesAlojados');

        if ($animalesAgregados === 0) {
            $instalacion->refresh();

            if (!$instalacion->activa) {
                return response()->json([
                    'message' => 'La instalación está desactivada y no se pueden alojar animales.',
                    'errors' => [
                        'id' => ['La instalación está desactivada.'],
                    ],
                ], 422);
            }

            return response()->json([
                'message' => "La zona está llena: hay {$instalacion->animalesAlojados} de {$instalacion->capacidadMax} animales.",
                'animalesAlojados' => $instalacion->animalesAlojados,
                'capacidadMax' => $instalacion->capacidadMax,
                'errors' => [
                    'id' => ['La instalación ha alcanzado su capacidad máxima.'],
                ],
            ], 422);
        }

        $instalacion->refresh();

        return response()->json([
            'data' => $instalacion,
            'message' => 'El animal se ha alojado correctamente.',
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
