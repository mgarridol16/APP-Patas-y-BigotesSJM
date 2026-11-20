<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\PreferenciaAdoptante;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class PreferenciasController extends Controller
{
    public function obtenerPreferencias(Request $request)
    {
        $user = Auth::user();

        if (!$user) {
            return response()->json([
                "success" => false,
                "message" => "No autorizado"
            ], 403);
        }

        $preferencias = PreferenciaAdoptante::where('user_id', $user->id)->first();

        return response()->json([
            "success" => true,
            "data" => $preferencias
        ], 200);
    }

    public function actualizarPreferencias(Request $request)
    {
        $user = Auth::user();

        if (!$user) {
            return response()->json([
                "success" => false,
                "message" => "No autorizado"
            ], 403);
        }

        $reglas = [
            'especie' => 'nullable|in:perro,gato,conejo,ave,otro',
            'tamano' => 'nullable|in:pequeno,mediano,grande',
            'tipo_vivienda' => 'nullable|in:piso,casa,chalet',
            'tamano_vivienda' => 'nullable|in:pequena,mediana,grande',
            'jardin' => 'boolean',
            'tiempo_disponible' => 'nullable|in:poco,medio,mucho',
            'nivel_actividad' => 'nullable|in:bajo,medio,alto',
            'ninos' => 'boolean',
            'otros_animales' => 'boolean',
            'experiencia' => 'nullable|in:ninguna,algo,mucha',
            'necesidades_especiales' => 'boolean',
            'caracter' => 'nullable|in:tranquilo,jugueton,activo',
            'restricciones_convivencia' => 'nullable|string|max:1000',
        ];

        $messages = [
            'especie.in' => 'La especie seleccionada no es válida',
            'tamano.in' => 'El tamaño del animal no es válido',
            'tipo_vivienda.in' => 'El tipo de vivienda no es válido',
            'tamano_vivienda.in' => 'El tamaño de la vivienda no es válido',
            'tiempo_disponible.in' => 'El tiempo disponible no es válido',
            'nivel_actividad.in' => 'El nivel de actividad no es válido',
            'experiencia.in' => 'El nivel de experiencia no es válido',
            'caracter.in' => 'El carácter no es válido',
        ];

        $validator = Validator::make($request->all(), $reglas, $messages);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $preferencias = PreferenciaAdoptante::where('user_id', $user->id)->first();

        if ($preferencias) {

            $preferencias->especie = $request->input('especie');
            $preferencias->tamano = $request->input('tamano');
            $preferencias->tipo_vivienda = $request->input('tipo_vivienda');
            $preferencias->tamano_vivienda = $request->input('tamano_vivienda');
            $preferencias->jardin = $request->input('jardin');
            $preferencias->tiempo_disponible = $request->input('tiempo_disponible');
            $preferencias->nivel_actividad = $request->input('nivel_actividad');
            $preferencias->ninos = $request->input('ninos');
            $preferencias->otros_animales = $request->input('otros_animales');
            $preferencias->experiencia = $request->input('experiencia');
            $preferencias->necesidades_especiales = $request->input('necesidades_especiales');
            $preferencias->caracter = $request->input('caracter');
            $preferencias->restricciones_convivencia = $request->input('restricciones_convivencia');

            $preferencias->save();
        } else {

            $preferencias = new PreferenciaAdoptante();

            $preferencias->user_id = $user->id;
            $preferencias->especie = $request->input('especie');
            $preferencias->tamano = $request->input('tamano');
            $preferencias->tipo_vivienda = $request->input('tipo_vivienda');
            $preferencias->tamano_vivienda = $request->input('tamano_vivienda');
            $preferencias->jardin = $request->input('jardin');
            $preferencias->tiempo_disponible = $request->input('tiempo_disponible');
            $preferencias->nivel_actividad = $request->input('nivel_actividad');
            $preferencias->ninos = $request->input('ninos');
            $preferencias->otros_animales = $request->input('otros_animales');
            $preferencias->experiencia = $request->input('experiencia');
            $preferencias->necesidades_especiales = $request->input('necesidades_especiales');
            $preferencias->caracter = $request->input('caracter');
            $preferencias->restricciones_convivencia = $request->input('restricciones_convivencia');

            $preferencias->save();
        }

        return response()->json([
            "success" => true,
            "message" => "Preferencias actualizadas correctamente",
            "data" => $preferencias
        ], 200);
    }
}
