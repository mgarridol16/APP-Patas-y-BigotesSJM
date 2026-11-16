<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Animal;
use Illuminate\Http\Request;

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

        $animal = Animal::create([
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
            'fotografia' => $request->fotografia
        ]);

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
        $animal = Animal::find($id);

        if (!$animal) {
            return response()->json([
                "success" => false,
                "message" => "Animal no encontrado"
            ], 404);
        }

        // Actualiza el registro con todos los datos validados del request
        $animal->update($request->all());

        return response()->json([
            "success" => true,
            "message" => "Ficha del animal actualizada correctamente",
            "data" => $animal
        ], 200);
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
