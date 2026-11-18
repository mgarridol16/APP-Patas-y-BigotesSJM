<?php

namespace App\Http\Controllers;

use App\Models\Instalacion;
use App\Models\Animal;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class InstalacionController extends Controller
{
    /**Almacenar una nueva instalación en la base de datos. */
    public function registrarInstalacion(Request $request)
    {
        $this->normalizarEspecieAdmitida($request);
        $validated = $request->validate([
            'zona' => 'required|string|max:255',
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

        $instalacion = DB::transaction(function () use ($id, $validated) {
            $instalacion = Instalacion::whereKey($id)->lockForUpdate()->firstOrFail();
            $capacidadMaxima = $validated['capacidadMax'] ?? $instalacion->capacidadMax;
            $animalesAlojados = $validated['animalesAlojados'] ?? $instalacion->animalesAlojados;
            $asignados = $instalacion->animales()->count();

            if ($animalesAlojados > $capacidadMaxima || $animalesAlojados < $asignados) {
                throw ValidationException::withMessages([
                    'animalesAlojados' => 'La ocupación debe estar entre los animales asignados y la capacidad máxima.',
                ]);
            }

            if ($asignados > 0 && (
                (array_key_exists('especie_admitida', $validated) && $validated['especie_admitida'] !== ($instalacion->especie_admitida === null ? null : Str::lower(trim($instalacion->especie_admitida))))
                || (array_key_exists('activa', $validated) && !$validated['activa'])
            )) {
                throw ValidationException::withMessages([
                    'instalacion' => 'No se puede desactivar ni cambiar la especie de una zona con animales asignados.',
                ]);
            }

            $instalacion->update($validated);

            return $instalacion->fresh();
        });

        return response()->json([
            'data' => $instalacion,
            'message' => 'Instalación actualizada con éxito.',
        ], 200);
    }

    public function eliminarInstalacion(int $id)
    {
        DB::transaction(function () use ($id) {
            $instalacion = Instalacion::whereKey($id)->lockForUpdate()->firstOrFail();
            if ($instalacion->animales()->exists()) {
                throw ValidationException::withMessages([
                    'instalacion' => 'No se puede borrar una zona con animales asignados.',
                ]);
            }
            $instalacion->delete();
        });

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

        DB::transaction(function () use ($validated) {
            $instalacion = Instalacion::whereKey($validated['id'])->lockForUpdate()->firstOrFail();
            if ($instalacion->animales()->exists()) {
                throw ValidationException::withMessages([
                    'instalacion' => 'No se puede desactivar una zona con animales asignados.',
                ]);
            }
            $instalacion->update(['activa' => false]);
        });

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

        $animal = DB::transaction(function () use ($id, $validated) {
            $instalacion = Instalacion::whereKey($id)->lockForUpdate()->firstOrFail();
            $animal = Animal::whereKey($validated['animal_id'])->lockForUpdate()->firstOrFail();

            if (!$animal->pendiente_ubicacion || $animal->instalacion_id !== null) {
                throw ValidationException::withMessages(['animal_id' => 'El animal ya no está pendiente de asignación.']);
            }

            if (!$instalacion->activa) {
                throw ValidationException::withMessages(['instalacion' => 'La zona está desactivada.']);
            }
            if (Str::lower(Str::ascii(trim($instalacion->estadoManteniemiento ?? ''))) === 'revision') {
                throw ValidationException::withMessages(['instalacion' => 'La zona está en revisión.']);
            }
            if ($instalacion->especie_admitida === null || Str::lower(trim($instalacion->especie_admitida)) !== Str::lower(trim($animal->especie))) {
                throw ValidationException::withMessages(['instalacion' => 'La zona no es compatible con la especie del animal.']);
            }
            if ($instalacion->animalesAlojados >= $instalacion->capacidadMax) {
                throw ValidationException::withMessages(['instalacion' => 'La zona ha alcanzado su capacidad máxima.']);
            }

            $instalacion->increment('animalesAlojados');
            $animal->instalacion_id = $instalacion->id;
            $animal->pendiente_ubicacion = false;
            $animal->save();

            return $animal;
        });

        return response()->json([
            'data' => $animal,
            'message' => 'Animal asignado a la zona correctamente.',
        ]);
    }

    public function retirarAnimal(int $id, int $animalId)
    {
        DB::transaction(function () use ($id, $animalId) {
            $instalacion = Instalacion::whereKey($id)->lockForUpdate()->firstOrFail();
            $animal = Animal::whereKey($animalId)->lockForUpdate()->firstOrFail();
            if ((int) $animal->instalacion_id !== $instalacion->id) {
                throw ValidationException::withMessages(['animal_id' => 'El animal no está asignado a esta zona.']);
            }

            $instalacion->decrement('animalesAlojados');
            $animal->instalacion_id = null;
            $animal->pendiente_ubicacion = true;
            $animal->save();
        });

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
