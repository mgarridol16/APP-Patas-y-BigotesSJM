<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Trabajador;
use Illuminate\Support\Facades\Validator;


class TrabajadorController extends Controller
{

    public function obtenerTrabajadores()
    {
        $trabajadores = Trabajador::with('user')->get();

        return response()->json($trabajadores, 200);
    }


    public function crearTrabajador(Request $request)
    {

        $reglas = [
            'nombre'         => 'required|string|min:3|max:255|regex:/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/',
            'email'          => 'required|email|max:255|unique:users,email',
            'password'       => 'required|min:6',
            'tlf'            => 'required|string|min:9|max:15|regex:/^[0-9]+$/',
            'puesto'         => 'required|in:personal,veterinario',
            'especialidad'   => 'nullable|string|max:255|required_if:puesto,veterinario',
            'disponibilidad' => 'required|in:disponible,noDisponible',
            'estado'         => 'required|in:activo,inactivo',
            'foto_perfil'    => 'nullable|string|max:2048'
        ];

        $messages = [
            'required'            => 'El campo :attribute es obligatorio.',
            'required_if'         => 'El campo :attribute es obligatorio cuando el puesto es veterinario.',
            'unique'              => 'El :attribute ya está registrado en la base de datos.',
            'email'               => 'El campo :attribute debe ser un correo electrónico válido.',
            'max'                 => 'El campo :attribute no debe exceder el tamaño máximo permitido.',
            'min'                 => 'El campo :attribute no debe ser menor del tamaño permitido.',
            'puesto.in'           => 'El campo :attribute solo puede ser personal o veterinario',
            'disponibilidad.in'   => 'El campo :attribute solo puede ser disponible o noDisponible',
            'estado.in'           => 'El campo :attribute solo puede ser activo o inactivo',
            'nombre.regex'        => 'El campo :attribute solo puede contener letras y espacios.',
            'tlf.regex'           => 'El campo :attribute solo puede contener números.'
        ];


        $validator = Validator::make($request->all(), $reglas, $messages);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        if (User::withTrashed()->where('email', $request->input('email'))->exists()) {
            return response()->json(['Error' => 'Ya existe un usuario con ese email.'], 422);
        }

        $datosValidados = $validator->validated();

        if (empty($datosValidados['especialidad'])) {
            $datosValidados['especialidad'] = null;
        }

        if ($datosValidados['puesto'] !== 'veterinario') {
            $datosValidados['especialidad'] = null;
        }

        $fotoPerfil = null;
        if (array_key_exists('foto_perfil', $datosValidados) && !empty($datosValidados['foto_perfil'])) {
            $fotoPerfil = $datosValidados['foto_perfil'];
        }

        $usuario = User::create([
            'name'        => $datosValidados['nombre'],
            'email'       => $datosValidados['email'],
            'password'    => bcrypt($datosValidados['password']),
            'rol'         => $datosValidados['puesto'],
            'foto_perfil' => $fotoPerfil
        ]);

        $trabajador = Trabajador::create([
            'user_id'        => $usuario->id,
            'nombre'         => $datosValidados['nombre'],
            'tlf'            => $datosValidados['tlf'],
            'puesto'         => $datosValidados['puesto'],
            'especialidad'   => $datosValidados['especialidad'],
            'disponibilidad' => $datosValidados['disponibilidad'],
            'estado'         => $datosValidados['estado']
        ]);

        return response()->json([
            'message'    => 'Trabajador creado correctamente',
        ], 201);
    }


    public function editarTrabajador(Request $request, $idTrabajador)
    {

        $trabajador = Trabajador::find($idTrabajador);

        if (!$trabajador) {
            return response()->json(['Error' => 'El trabajador no existe'], 404);
        }

        $reglas = [
            'nombre'         => 'sometimes|required|string|min:3|max:255|regex:/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/',
            'tlf'            => 'sometimes|required|string|min:9|max:15|regex:/^[0-9]+$/',
            'puesto'         => 'sometimes|required|in:personal,veterinario',
            'especialidad'   => 'nullable|string|max:255',
            'disponibilidad' => 'sometimes|required|in:disponible,noDisponible',
            'estado'         => 'sometimes|required|in:activo,inactivo',
            'foto_perfil'    => 'sometimes|nullable|string|max:2048'
        ];

        $messages = [
            'max'               => 'El campo :attribute no debe exceder el tamaño máximo permitido.',
            'min'               => 'El campo :attribute no debe ser menor del tamaño permitido.',
            'puesto.in'         => 'El campo :attribute solo puede ser personal o veterinario',
            'disponibilidad.in' => 'El campo :attribute solo puede ser disponible o noDisponible',
            'estado.in'         => 'El campo :attribute solo puede ser activo o inactivo',
            'nombre.regex'      => 'El campo :attribute solo puede contener letras y espacios.',
            'tlf.regex'         => 'El campo :attribute solo puede contener números.'
        ];


        $validator = Validator::make($request->all(), $reglas, $messages);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $datosValidados = $validator->validated();

        if (array_key_exists('especialidad', $datosValidados)) {
            if (empty($datosValidados['especialidad'])) {
                $datosValidados['especialidad'] = null;
            }
        }

        if (isset($datosValidados['puesto']) && $datosValidados['puesto'] === 'personal') {
            $datosValidados['especialidad'] = null;
        }

        $trabajador->update($datosValidados);
        $trabajador->save();

        if (isset($datosValidados['puesto']) || array_key_exists('foto_perfil', $datosValidados)) {
            $usuario = $trabajador->user;

            if (!$usuario) {
                $usuario = User::withTrashed()->find($trabajador->user_id);
            }

            if ($usuario) {
                if (isset($datosValidados['puesto'])) {
                    $usuario->rol = $datosValidados['puesto'];
                }

                if (array_key_exists('foto_perfil', $datosValidados)) {
                    $usuario->foto_perfil = $datosValidados['foto_perfil'];
                }

                $usuario->save();
            }
        }

        return response()->json([
            'message'    => 'Trabajador actualizado correctamente',
            'trabajador' => $trabajador->fresh('user')
        ], 200);
    }


    public function activarTrabajador(Request $request, $idTrabajador)
    {

        $trabajador = Trabajador::find($idTrabajador);

        if (!$trabajador) {
            return response()->json(["Error" => "El trabajador no existe"], 404);
        }

        $trabajador->estado = 'activo';
        $trabajador->save();

        if (empty($trabajador->user)) {
            $usuario = User::withTrashed()->find($trabajador->user_id);

            if ($usuario) {
                $usuario->restore();
            }
        }

        return response()->json([
            'message' => 'Trabajador activado correctamente'
        ], 200);
    }


    public function desactivarTrabajador(Request $request, $idTrabajador)
    {

        $trabajador = Trabajador::find($idTrabajador);

        if (!$trabajador) {
            return response()->json(["Error" => "El trabajador no existe"], 404);
        }

        $trabajador->estado = 'inactivo';
        $trabajador->save();

        if ($trabajador->user) {
            $trabajador->user->delete();
        }

        return response()->json([
            'message' => 'Trabajador desactivado correctamente'
        ], 200);
    }
}
