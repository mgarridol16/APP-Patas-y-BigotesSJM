<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Animal;
use App\Models\PreferenciaAdoptante;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class AnimalController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $animales = Animal::all();
        return response()->json([
            "success" => true,
            "data" => $animales
        ], 200);
    }



    public function obtenerMatch()
    {
        $usuario = Auth::user();

        $preferencias = PreferenciaAdoptante::where('user_id', $usuario->id)->first();

        $especiePreferida = "";
        $tamanoPreferido = "";
        $caracterPreferido = "";
        $tiempoDisponible = "";
        $ninosEnCasa = 0;
        $otrosAnimalesEnCasa = 0;
        $tieneJardin = 0;

        if ($preferencias !== null) {
            $especiePreferida = strtolower($preferencias->especie);
            $tamanoPreferido = strtolower($preferencias->tamano);
            $caracterPreferido = strtolower($preferencias->caracter);
            $tiempoDisponible = strtolower($preferencias->tiempo_disponible);
            $ninosEnCasa = $preferencias->ninos;
            $otrosAnimalesEnCasa = $preferencias->otros_animales;
            $tieneJardin = $preferencias->jardin;
        }

        $animales = Animal::where('estado_actual', 'disponible')->get();

        $animalesMatch = [];

        foreach ($animales as $animal) {
            $esCompatible = true;


            if ($especiePreferida != "" && strtolower($animal->especie) != $especiePreferida) {
                $esCompatible = false;
            }

            if ($ninosEnCasa == 1 && $animal->compatible_ninos != null && $animal->compatible_ninos == 0) {
                $esCompatible = false;
            }

            if ($otrosAnimalesEnCasa == 1 && $animal->compatible_otros_animales != null && $animal->compatible_otros_animales == 0) {
                $esCompatible = false;
            }

            if ($tieneJardin == 0 && $animal->requiere_jardin == 1) {
                $esCompatible = false;
            }

            if ($esCompatible) {
                $puntos = 0;

                if ($tamanoPreferido != "" && strtolower($animal->tamano) == $tamanoPreferido) {
                    $puntos = $puntos + 20;
                }

                if ($caracterPreferido != "" && $animal->caracter != null && $animal->caracter == $caracterPreferido) {
                    $puntos = $puntos + 20;
                }

                if ($tiempoDisponible != "" && $animal->nivel_energia != null) {
                    if ($tiempoDisponible == "mucho") {
                        $puntos = $puntos + 20;
                    }

                    if ($tiempoDisponible == "medio" && $animal->nivel_energia != "alta") {
                        $puntos = $puntos + 20;
                    }

                    if ($tiempoDisponible == "poco" && $animal->nivel_energia == "baja") {
                        $puntos = $puntos + 20;
                    }
                }

                $animal->puntosCompatibilidad = $puntos;

                $animalesMatch[] = $animal;
            }
        }

        
        $hayCambio = true;

        while ($hayCambio) {
            $hayCambio = false;

            for ($i = 0; $i < count($animalesMatch) - 1; $i = $i + 1) {
                if ($animalesMatch[$i]->puntosCompatibilidad < $animalesMatch[$i + 1]->puntosCompatibilidad) {
                    $temporal = $animalesMatch[$i];
                    $animalesMatch[$i] = $animalesMatch[$i + 1];
                    $animalesMatch[$i + 1] = $temporal;
                    $hayCambio = true;
                }
            }
        }

        return response()->json([
            "success" => true,
            "data" => $animalesMatch
        ], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'nombre' => 'required|string',
            'especie' => 'required|string',
            'edad' => 'required|integer',
            'sexo' => 'required|string',
            'fecha_entrada' => 'required|date',
            'motivo_entrada' => 'required|string',
        ]);

        $animal = new Animal([
            'nombre' => $request->nombre,
            'especie' => $request->especie,
            'raza' => $request->raza ?? 'Mestizo',
            'edad' => $request->edad,
            'sexo' => $request->sexo,
            'tamano' => $request->tamano ?? 'mediano',
            'peso' => $request->peso ?? 0,
            'fecha_entrada' => $request->fecha_entrada,
            'motivo_entrada' => $request->motivo_entrada,
            'estado_actual' => 'disponible', // Entra siempre disponible por defecto porque no se va a modificar en el formulario de dar en adopcion
            'fotografia' => $request->fotografia,
            'caracter' => $request->caracter ?? null,
            'nivel_energia' => $request->nivel_energia ?? null,
            'compatible_ninos' => $request->compatible_ninos ?? null,
            'compatible_otros_animales' => $request->compatible_otros_animales ?? null,
            'requiere_jardin' => $request->requiere_jardin ?? null
        ]);
        $animal->pendiente_ubicacion = true;
        $animal->save();

        return response()->json([
            "success" => true,
            "message" => "Animal registrado correctamente en la base de datos",
            "data" => $animal
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate(['especie' => 'sometimes|required|string']);
        return DB::transaction(function () use ($request, $id) {
            $animal = Animal::whereKey($id)->lockForUpdate()->first();
            if (!$animal) {
                return response()->json([
                    "success" => false,
                    "message" => "Animal no encontrado"
                ], 404);
            }

            if ($animal->instalacion_id && $request->has('especie')
                && Str::lower(trim($request->especie)) !== Str::lower(trim($animal->especie))) {
                return response()->json([
                    'message' => 'No se puede cambiar la especie de un animal asignado a una instalación.',
                ], 422);
            }

            $animal->update($request->all());

            return response()->json([
                "success" => true,
                "message" => "Ficha del animal actualizada correctamente",
                "data" => $animal
            ], 200);
        });
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
