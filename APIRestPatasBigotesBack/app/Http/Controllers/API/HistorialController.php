<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Historial;
use App\Models\Trabajador;
use App\Models\Animal;
use Illuminate\Validation\Rule;

class HistorialController extends Controller
{
    public const TIPOS_ACONTECIMIENTO = [
        'entrada',
        'vacunacion',
        'desparasitacion',
        'revision',
        'enfermedad',
        'incidencia',
        'solicitud_adopcion',
        'adopcion',
    ];
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Historial::with(['animal', 'trabajador'])
            ->orderByDesc('fecha')
            ->orderByDesc('id');

        if ($request->filled('animal_id')) {
            $query->where('animal_id', $request->integer('animal_id'));
        }

        return response()->json([
            'data' => $query->get(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $user = $request->user();
        $rol = strtolower($user->rol ?? '');

        // if (!in_array($rol, ['admin', 'administrador', 'veterinario'], true)) {
        //     return response()->json([
        //         'message' => 'Solo los administradores y veterinarios pueden añadir registros al historial.',
        //     ], 403);
        // }

        $validated = $request->validate([
            'animal_id' => ['required', 'integer', 'exists:animals,id'],
            'fecha' => ['required', 'date'],
            'tipo' => ['required', 'string', Rule::in(self::TIPOS_ACONTECIMIENTO)],
            'descripcion' => ['required', 'string'],
            'diagnostico' => ['nullable', 'string'],
            'tratamiento' => ['nullable', 'string'],
            'num_vacunas' => ['nullable', 'integer', 'min:0'],
            'observaciones' => ['nullable', 'string'],
        ]);

        $trabajador = Trabajador::where('user_id', $user->id)->first();

        if (!$trabajador) {
            return response()->json([
                'message' => 'No se encontró un perfil de trabajador asociado a tu usuario.',
            ], 422);
        }

        // Si es veterinario, comprueba que el animal esté asignado a ese veterinario en concreto
        if ($rol === 'veterinario') {
            $animal = Animal::with('veterinarios')->findOrFail($validated['animal_id']);
            $estaAsignado = $animal->veterinarios->contains('id', $trabajador->id);

            if (!$estaAsignado) {
                return response()->json([
                    'message' => 'Solo puedes añadir historial a los animales que tienes asignados.',
                ], 403);
            }
        }

        $historial = Historial::create([
            'animal_id' => $validated['animal_id'],
            'trabajador_id' => $trabajador->id,
            'fecha' => $validated['fecha'],
            'tipo' => $validated['tipo'],
            'descripcion' => $validated['descripcion'],
            'diagnostico' => $validated['diagnostico'] ?? null,
            'tratamiento' => $validated['tratamiento'] ?? null,
            'num_vacunas' => $validated['num_vacunas'] ?? 0,
            'observaciones' => $validated['observaciones'] ?? null,
        ]);

        $historial->load(['animal', 'trabajador']);

        return response()->json([
            'message' => 'Acontecimiento registrado en el historial clínico.',
            'data' => $historial,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $historial = Historial::with(['animal', 'trabajador'])->findOrFail($id);

        return response()->json([
            'data' => $historial,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $historial = Historial::findOrFail($id);

        $validated = $request->validate([
            'fecha' => ['sometimes', 'date'],
            'tipo' => ['sometimes', 'string', Rule::in(self::TIPOS_ACONTECIMIENTO)],
            'descripcion' => ['sometimes', 'string'],
            'num_vacunas' => ['nullable', 'integer', 'min:0'],
            'diagnostico' => ['nullable', 'string'],
            'tratamiento' => ['nullable', 'string'],
            'observaciones' => ['nullable', 'string'],
        ]);

        $historial->update($validated);
        $historial->load(['animal', 'trabajador']);

        return response()->json([
            'message' => 'Historial actualizado.',
            'data' => $historial,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $historial = Historial::findOrFail($id);
        $historial->delete();

        return response()->json([
            'message' => 'Registro de historial eliminado.',
        ]);
    }
}
