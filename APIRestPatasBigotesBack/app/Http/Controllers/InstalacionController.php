<?php

namespace App\Http\Controllers;

use App\Models\Instalacion;
use App\Models\Animal;
use App\Models\Tarea;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class InstalacionController extends Controller
{
    /**Almacenar una nueva instalación en la base de datos. */
    public function registrarInstalacion(Request $request)
    {
        $this->normalizarEspecieAdmitida($request);
        $validated = $request->validate([
            'zona' => 'required|string|max:255',
            'tipo' => 'sometimes|required|in:normal,enfermeria',
            'especie_admitida' => 'nullable|in:perro,gato,conejo,ave,otro',
            'capacidadMax' => 'required|integer|min:1',
            'animalesAlojados' => 'sometimes|integer|min:0',
            'estadoLimpieza' => 'nullable|string|max:255',
            'estadoManteniemiento' => 'nullable|string|max:255',
            'observaciones' => 'nullable|string',
            'fechaUltimaLimpieza' => 'nullable|date',
            'fechaProximaLimpieza' => 'nullable|date',
        ]);

        $validated['animalesAlojados'] = $validated['animalesAlojados'] ?? 0;
        if (($validated['tipo'] ?? 'normal') === 'enfermeria') {
            if ((int) $validated['capacidadMax'] !== 1 || $validated['animalesAlojados'] > 1) {
                return response()->json(['Error' => 'Una enfermería solo puede tener capacidad para un animal.'], 422);
            }
            $validated['especie_admitida'] = null;
        }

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
        $this->normalizarEspecieAdmitida($request);
        $validated = $request->validate([
            'zona' => 'sometimes|required|string|max:255',
            'tipo' => 'sometimes|required|in:normal,enfermeria',
            'especie_admitida' => 'sometimes|nullable|in:perro,gato,conejo,ave,otro',
            'capacidadMax' => 'sometimes|required|integer|min:1',
            'animalesAlojados' => 'sometimes|required|integer|min:0',
            'activa' => 'sometimes|required|boolean',
            'estadoLimpieza' => 'sometimes|nullable|string|max:255',
            'estadoManteniemiento' => 'sometimes|nullable|string|max:255',
            'observaciones' => 'sometimes|nullable|string',
            'fechaUltimaLimpieza' => 'sometimes|nullable|date',
            'fechaProximaLimpieza' => 'sometimes|nullable|date',
        ]);

        $resultado = DB::transaction(function () use ($id, $validated) {
            $instalacion = Instalacion::whereKey($id)->lockForUpdate()->first();
            if ($instalacion === null) {
                return [
                    'error' => 'Instalación no encontrada.',
                    'status' => 404,
                ];
            }
            $capacidadMaxima = $validated['capacidadMax'] ?? $instalacion->capacidadMax;
            $animalesAlojados = $validated['animalesAlojados'] ?? $instalacion->animalesAlojados;
            $asignados = $instalacion->animales()->count();
            $tipo = $validated['tipo'] ?? $instalacion->tipo;

            if ($tipo === 'enfermeria') {
                if ((int) $capacidadMaxima !== 1 || $animalesAlojados > 1) {
                    return ['error' => 'Una enfermería solo puede tener capacidad para un animal.', 'status' => 422];
                }
                $validated['especie_admitida'] = null;
            }

            if ($asignados > 0 && $tipo !== $instalacion->tipo) {
                return ['error' => 'No se puede cambiar el tipo de una zona ocupada.', 'status' => 422];
            }

            if ($animalesAlojados > $capacidadMaxima || $animalesAlojados < $asignados) {
                return [
                    'error' => 'La ocupación debe estar entre los animales asignados y la capacidad máxima.',
                    'status' => 422,
                ];
            }

            if ($asignados > 0 && (
                (array_key_exists('especie_admitida', $validated) && $validated['especie_admitida'] !== ($instalacion->especie_admitida === null ? null : Str::lower(trim($instalacion->especie_admitida))))
                || (array_key_exists('activa', $validated) && !$validated['activa'])
            )) {
                return [
                    'error' => 'No se puede desactivar ni cambiar la especie de una zona con animales asignados.',
                    'status' => 422,
                ];
            }

            $instalacion->update($validated);

            return [
                'data' => $instalacion->fresh(),
            ];
        });

        if (isset($resultado['error'])) {
            return response()->json(['Error' => $resultado['error']], $resultado['status']);
        }

        return response()->json([
            'data' => $resultado['data'],
            'message' => 'Instalación actualizada con éxito.',
        ], 200);
    }

    public function eliminarInstalacion(int $id)
    {
        $resultado = DB::transaction(function () use ($id) {
            $instalacion = Instalacion::whereKey($id)->lockForUpdate()->first();
            if ($instalacion === null) {
                return [
                    'error' => 'Instalación no encontrada.',
                    'status' => 404,
                ];
            }

            if ($instalacion->animales()->exists()) {
                return [
                    'error' => 'No se puede borrar una zona con animales asignados.',
                    'status' => 422,
                ];
            }
            $instalacion->delete();

            return ['ok' => true];
        });

        if (isset($resultado['error'])) {
            return response()->json(['Error' => $resultado['error']], $resultado['status']);
        }

        return response()->json([
            'message' => 'Instalación eliminada con éxito.',
        ], 200);
    }

    public function consultarCapacidad(Request $request)
    {
        $validated = $request->validate([
            'id' => 'required|integer|exists:instalaciones,id',
        ]);

        $instalacion = Instalacion::find($validated['id']);
        if ($instalacion === null) {
            return response()->json(['Error' => 'Instalación no encontrada.'], 404);
        }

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

        $resultado = DB::transaction(function () use ($validated) {
            $instalacion = Instalacion::whereKey($validated['id'])->lockForUpdate()->first();
            if ($instalacion === null) {
                return [
                    'error' => 'Instalación no encontrada.',
                    'status' => 404,
                ];
            }

            if ($instalacion->animales()->exists()) {
                return [
                    'error' => 'No se puede desactivar una zona con animales asignados.',
                    'status' => 422,
                ];
            }
            $instalacion->update(['activa' => false]);

            return ['ok' => true];
        });

        if (isset($resultado['error'])) {
            return response()->json(['Error' => $resultado['error']], $resultado['status']);
        }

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

        $instalacion = Instalacion::find($validated['id']);
        if ($instalacion === null) {
            return response()->json(['Error' => 'Instalación no encontrada.'], 404);
        }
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
        $instalaciones = Instalacion::with('animales:id,nombre,especie,instalacion_id')->get();

        return response()->json([
            'data' => $instalaciones,
            'message' => '¡Listado de instalaciones obtenido con éxito!',
        ], 200);
    }

    public function perrosPendientes()
    {
        return response()->json([
            'data' => Animal::where('pendiente_ubicacion', true)
                ->whereNull('instalacion_id')
                ->whereRaw('LOWER(TRIM(especie)) = ?', ['perro'])
                ->orderBy('id')
                ->get(['id', 'nombre', 'especie', 'raza', 'edad']),
        ]);
    }

    public function animalesPendientes()
    {
        return response()->json([
            'data' => Animal::where('pendiente_ubicacion', true)
                ->whereNull('instalacion_id')
                ->orderBy('id')
                ->get(['id', 'nombre', 'especie', 'raza', 'edad']),
        ]);
    }

    public function asignarAnimal(Request $request, int $id)
    {
        $validated = $request->validate([
            'animal_id' => 'required|integer|exists:animals,id',
        ]);

        $resultado = DB::transaction(function () use ($id, $validated) {
            $instalacion = Instalacion::whereKey($id)->lockForUpdate()->first();
            if ($instalacion === null) {
                return [
                    'error' => 'Instalación no encontrada.',
                    'status' => 404,
                ];
            }
            $animal = Animal::whereKey($validated['animal_id'])->lockForUpdate()->first();
            if ($animal === null) {
                return [
                    'error' => 'Animal no encontrado.',
                    'status' => 404,
                ];
            }

            if (!$animal->pendiente_ubicacion || $animal->instalacion_id !== null) {
                return [
                    'error' => 'El animal ya no está pendiente de asignación.',
                    'status' => 422,
                ];
            }

            if (!$instalacion->activa) {
                return ['error' => 'La zona está desactivada.', 'status' => 422];
            }
            if ($instalacion->tipo !== 'enfermeria' && Tarea::where('tipo_tarea', 'veterinario')
                ->where('animal_id', $animal->id)
                ->whereIn('estado', ['pendiente', 'en_progreso'])->exists()) {
                return ['error' => 'Un animal con una tarea veterinaria abierta debe estar en enfermería.', 'status' => 422];
            }
            if (Str::lower(Str::ascii(trim($instalacion->estadoManteniemiento ?? ''))) === 'revision') {
                return ['error' => 'La zona está en revisión.', 'status' => 422];
            }
            if ($instalacion->tipo !== 'enfermeria' && ($instalacion->especie_admitida === null || Str::lower(trim($instalacion->especie_admitida)) !== Str::lower(trim($animal->especie)))) {
                return ['error' => 'La zona no es compatible con la especie del animal.', 'status' => 422];
            }
            if ($instalacion->animalesAlojados >= $instalacion->capacidadMax) {
                return ['error' => 'La zona ha alcanzado su capacidad máxima.', 'status' => 422];
            }

            $instalacion->increment('animalesAlojados');
            $animal->instalacion_id = $instalacion->id;
            $animal->pendiente_ubicacion = false;
            $animal->save();

            return ['data' => $animal];
        });

        if (isset($resultado['error'])) {
            return response()->json(['Error' => $resultado['error']], $resultado['status']);
        }

        return response()->json([
            'data' => $resultado['data'],
            'message' => 'Animal asignado a la zona correctamente.',
        ]);
    }

    public function retirarAnimal(int $id, int $animalId)
    {
        $resultado = DB::transaction(function () use ($id, $animalId) {
            $instalacion = Instalacion::whereKey($id)->lockForUpdate()->first();
            if ($instalacion === null) {
                return [
                    'error' => 'Instalación no encontrada.',
                    'status' => 404,
                ];
            }
            $animal = Animal::whereKey($animalId)->lockForUpdate()->first();
            if ($animal === null) {
                return [
                    'error' => 'Animal no encontrado.',
                    'status' => 404,
                ];
            }
            if ((int) $animal->instalacion_id !== $instalacion->id) {
                return [
                    'error' => 'El animal no está asignado a esta zona.',
                    'status' => 422,
                ];
            }

            if ($instalacion->tipo === 'enfermeria' && Tarea::where('tipo_tarea', 'veterinario')
                ->where('animal_id', $animal->id)
                ->whereIn('estado', ['pendiente', 'en_progreso'])->exists()) {
                return ['error' => 'Finaliza la tarea veterinaria antes de retirar al animal de enfermería.', 'status' => 422];
            }

            $instalacion->decrement('animalesAlojados');
            $animal->instalacion_id = null;
            $animal->pendiente_ubicacion = true;
            $animal->save();

            return ['ok' => true];
        });

        if (isset($resultado['error'])) {
            return response()->json(['Error' => $resultado['error']], $resultado['status']);
        }

        return response()->json(['message' => 'Animal retirado de la zona y pendiente de asignación.']);
    }

    private function normalizarEspecieAdmitida(Request $request): void
    {
        $especie = $request->input('especie_admitida');
        if (is_string($especie)) {
            $request->merge(['especie_admitida' => Str::lower(trim($especie))]);
        }
    }
}
