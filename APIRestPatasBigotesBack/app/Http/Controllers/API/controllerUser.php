<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class controllerUser extends Controller
{
    public function editUser (Request $request, $idUser){

        $user = Auth::user();

        if (!$user || (int)$user->id !== (int)$idUser) {
            return response()->json([
                "success" => false,
                "message" => "No autorizado: no puedes editar a otro usuario"
            ], 403);
        }

        $messages = [
            'nameUser.min' => 'El nombre debe tener al menos 3 letras.',
            'nameUser.max' => 'El nombre no puede superar los 255 caracteres.',
            'nameUser.regex' => 'El nombre solo puede contener letras y espacios.',
            'email.email' => 'Introduce un email válido.',
            'email.max' => 'El email no puede superar los 255 caracteres.',
            'email.unique' => 'Ya existe un usuario con ese email.'
        ];

        $validator = Validator::make($request->all(), [
            'nameUser' => 'nullable|string|min:3|max:255|regex:/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/',
            'email' => 'nullable|email|max:255|unique:users,email,' . $user->id,
            'fotoPerfil' => 'nullable|string|max:2048',
        ], $messages);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        if ($request->filled('nameUser')) {
            $user->name = $request->input('nameUser');
        }

        if ($request->filled('email')) {
            $user->email = $request->input('email');
        }

        if ($request->filled('fotoPerfil')) {
            $user->foto_perfil = $request->input('fotoPerfil');
        }

        $user->save();

        return response()->json([
            "success" => true,
            "message" => "Usuario actualizado correctamente",
            "data" => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
            ]
        ], 200);
    }


    public function obtenerUser (Request $request, $idUser){

        $user = Auth::user();

        if (!$user || (int)$user->id !== (int)$idUser) {
            return response()->json([
                "success" => false,
                "message" => "No autorizado"
            ], 403);
        }

        return response()->json([
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'rol' => $user->rol,
            'fotoPerfil' => $user->foto_perfil
        ], 200);
    }
}
