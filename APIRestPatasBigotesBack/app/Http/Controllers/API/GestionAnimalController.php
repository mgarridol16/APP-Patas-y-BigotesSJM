<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Animal;
use App\Models\Trabajador;
use Illuminate\Support\Facades\Validator;


class GestionAnimalController extends Controller
{

    public function obtenerAnimales(Request $request)
    {

        $user = $request->user();

        $miTrabajadorId = null;

        $trabajador = null;
        $trabajadoresDelUser = Trabajador::where('user_id', $user->id)->get();
        foreach ($trabajadoresDelUser as $t) {
            $trabajador = $t;
        }

        if ($trabajador) {
            $miTrabajadorId = $trabajador->id;
        }

        $todosLosAnimales = Animal::with('veterinarios')->get();

        $animales = [];

        foreach ($todosLosAnimales as $animal) {
            $tieneVeterinario = false;

            foreach ($animal->veterinarios as $vet) {
                $tieneVeterinario = true;
            }

            if ($user->rol === 'admin') {
                $animales[] = $animal;
            } else if ($user->rol === 'veterinario') {
                if ($trabajador) {
                    foreach ($animal->veterinarios as $vet) {
                        if ($vet->id === $trabajador->id) {
                            $animales[] = $animal;
                        }
                    }
                }
            } else {
                if (!$tieneVeterinario) {
                    $animales[] = $animal;
                }
            }
        }

        return response()->json([
            'data'           => $animales,
            'miTrabajadorId' => $miTrabajadorId
        ], 200);
    }


    public function asociarVeterinarios(Request $request, $idAnimal)
    {

        $reglas = [
            'idTrabajador' => 'required|integer|exists:trabajadores,id'
        ];

        $messages = [
            'required' => 'El campo :attribute es obligatorio.',
            'exists'   => 'El trabajador no existe.'
        ];

        $validator = Validator::make($request->all(), $reglas, $messages);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $datosValidados = $validator->validated();

        $animal = Animal::find($idAnimal);

        if (!$animal) {
            return response()->json(['Error' => 'El animal no existe'], 404);
        }

        $trabajador = Trabajador::find($datosValidados['idTrabajador']);

        if ($trabajador->puesto !== 'veterinario') {
            return response()->json(['Error' => 'Solo se pueden asociar veterinarios.'], 422);
        }

        if ($trabajador->estado !== 'activo') {
            return response()->json(['Error' => 'El veterinario está desactivado.'], 422);
        }

        $asociados = $animal->veterinarios()->get();
        $yaAsociado = false;

        foreach ($asociados as $asociado) {
            if ($asociado->id === $trabajador->id) {
                $yaAsociado = true;
            }
        }

        if ($yaAsociado) {
            return response()->json(['Error' => 'Ese veterinario ya está asociado al animal.'], 422);
        }

        $animal->veterinarios()->attach($trabajador->id);
        $animal->veterinarios()->updateExistingPivot($trabajador->id, ['fecha_asignacion' => date('Y-m-d')]);

        $actualizado = Animal::with('veterinarios')->find($animal->id);

        return response()->json([
            'message' => 'Veterinario asociado correctamente',
            'animal'  => $actualizado
        ], 201);
    }


    public function desasociarVeterinariano(Request $request, $idAnimal, $idTrabajador)
    {

        $idTrabajador = (int) $idTrabajador;

        $animal = Animal::find($idAnimal);

        if (!$animal) {
            return response()->json(['Error' => 'El animal no existe'], 404);
        }

        $asociados = $animal->veterinarios()->get();
        $encontrado = false;

        foreach ($asociados as $asociado) {
            if ($asociado->id === $idTrabajador) {
                $encontrado = true;
            }
        }

        if (!$encontrado) {
            return response()->json(['Error' => 'Ese veterinario no está asociado al animal.'], 404);
        }

        $user = $request->user();

        if ($user->rol !== 'admin') {
            $trabajadorDelUser = null;
            $trabajadoresDelUser = Trabajador::where('user_id', $user->id)->get();
            foreach ($trabajadoresDelUser as $t) {
                $trabajadorDelUser = $t;
            }

            if (!$trabajadorDelUser || $trabajadorDelUser->id !== $idTrabajador) {
                return response()->json(['Error' => 'No puedes retirar a ese veterinario.'], 403);
            }
        }

        $animal->veterinarios()->detach($idTrabajador);

        $actualizado = Animal::with('veterinarios')->find($animal->id);

        return response()->json([
            'message' => 'Veterinario desasociado correctamente',
            'animal'  => $actualizado
        ], 200);
    }


    public function cambiarEstadoAnimal(Request $request, $idAnimal)
    {

        $reglas = [
            'estado' => 'required|in:disponible,enfermo,tratamiento,proceso,adoptado'
        ];

        $messages = [
            'required' => 'El estado es obligatorio.',
            'in'       => 'El estado indicado no es válido.'
        ];

        $validator = Validator::make($request->all(), $reglas, $messages);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $animal = Animal::find($idAnimal);

        if (!$animal) {
            return response()->json(['Error' => 'El animal no existe'], 404);
        }

        $user = $request->user();

        if ($user->rol !== 'admin') {
            $trabajadorDelUser = null;
            $trabajadoresDelUser = Trabajador::where('user_id', $user->id)->get();
            foreach ($trabajadoresDelUser as $t) {
                $trabajadorDelUser = $t;
            }

            $esAnimalMio = false;

            foreach ($animal->veterinarios as $vet) {
                if ($trabajadorDelUser && $vet->id === $trabajadorDelUser->id) {
                    $esAnimalMio = true;
                }
            }

            if (!$esAnimalMio) {
                return response()->json(['Error' => 'Solo puedes cambiar el estado de los animales que atiendes.'], 403);
            }
        }

        $animal->estado_actual = $validator->validated()['estado'];
        $animal->save();

        $actualizado = Animal::with('veterinarios')->find($animal->id);

        return response()->json([
            'message' => 'Estado actualizado correctamente',
            'animal'  => $actualizado
        ], 200);
    }
}
