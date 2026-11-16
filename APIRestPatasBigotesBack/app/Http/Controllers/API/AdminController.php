<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Trabajador;
use Illuminate\Support\Facades\Validator;


class AdminController extends Controller
{

    public function obtenerUsers()
    {
        $usuarios = User::withTrashed()->whereIn('rol', ['adoptante', 'admin'])->get();

        if (count($usuarios) > 0) {
            return response()->json($usuarios, 200);
        }

        return response()->json(["Error" => "no hay usuarios"], 404);
    }


    public function editarUser(Request $request, $idUser)
    {

        $usuario = User::find($idUser);

        if (!$usuario) {
            return response()->json(['Error' => 'El usuario no existe'], 404);
        }

        if (Trabajador::where('user_id', $usuario->id)->exists()) {
            return response()->json(['Error' => 'No puedes gestionar a un trabajador desde este panel. Usa el panel de personal.'], 403);
        }

        $reglas = [
            'name' => 'sometimes|nullable|string|min:3|max:255|regex:/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/',
            'rol'  => 'sometimes|nullable|in:adoptante,admin'
        ];

        $messages = [
            'max'   => 'El campo :attribute no debe exceder el tamaño máximo permitido.',
            'min'   => 'El campo :attribute no debe ser menor del tamaño permitido.',
            'in'    => 'El campo :attribute solo puede ser adoptante o admin',
            'regex' => 'El campo :attribute solo puede contener letras y espacios.'
        ];


        $validator = Validator::make($request->all(), $reglas, $messages);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }


        $datosValidados = $validator->validated();

        $usuario->update($datosValidados);
        $usuario->save();

        return response()->json([
            'message' => 'Usuario actualizado correctamente',
            'usuario' => $usuario
        ], 200);
    }


    public function cambiarRol(Request $request, $idUser)
    {

        $usuario = User::find($idUser);

        if (!$usuario) {
            return response()->json(['Error' => 'El usuario no existe'], 404);
        }

        if (Trabajador::where('user_id', $usuario->id)->exists()) {
            return response()->json(['Error' => 'No puedes gestionar a un trabajador desde este panel. Usa el panel de personal.'], 403);
        }

        $reglas = [
            'rol' => 'required|in:adoptante,admin'
        ];

        $validator = Validator::make($request->all(), $reglas);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $usuario->rol = $request->input('rol');
        $usuario->save();

        return response()->json([
            'message' => 'Rol actualizado correctamente',
            'usuario' => $usuario
        ], 200);
    }


    public function softDel(Request $request, $idUser)
    {

        $usuario = User::find($idUser);

        if (!$usuario) {
            return response()->json(["Error" => "El usuario no existe"], 404);
        }

        if (Trabajador::where('user_id', $usuario->id)->exists()) {
            return response()->json(['Error' => 'No puedes gestionar a un trabajador desde este panel. Usa el panel de personal.'], 403);
        }

        if ($usuario->id === auth()->id()) {
            return response()->json(["Error" => "No puedes desactivarte a ti mismo"], 400);
        }

        $usuario->delete();

        return response()->json([
            'message' => 'Usuario desactivado correctamente'
        ], 200);
    }


    public function darAlta(Request $request, $idUser)
    {

        $usuarios = User::onlyTrashed()->get();

        $usuario = $usuarios->firstWhere('id', $idUser);

        if (!$usuario) {
            return response()->json(["Error" => "El usuario no existe o ya está activo"], 404);
        }

        if (Trabajador::where('user_id', $usuario->id)->exists()) {
            return response()->json(['Error' => 'No puedes gestionar a un trabajador desde este panel. Usa el panel de personal.'], 403);
        }

        $usuario->restore();

        return response()->json([
            'message' => 'Usuario dado de alta correctamente'
        ], 200);
    }


    public function crearUser(Request $request)
    {

        $reglas = [
            'name'     => 'required|string|min:3|max:255|regex:/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/',
            'email'    => 'required|email|max:255|unique:users,email',
            'password' => 'required|min:6',
            'rol'      => 'required|in:adoptante,admin'
        ];

        $messages = [
            'required' => 'El campo :attribute es obligatorio.',
            'unique'   => 'El :attribute ya está registrado en la base de datos.',
            'email'    => 'El campo :attribute debe ser un correo electrónico válido.',
            'max'      => 'El campo :attribute no debe exceder el tamaño máximo permitido.',
            'min'      => 'El campo :attribute no debe ser menor del tamaño permitido.',
            'in'       => 'El campo :attribute solo puede ser adoptante o admin',
            'regex'    => 'El campo :attribute solo puede contener letras y espacios.'
        ];


        $validator = Validator::make($request->all(), $reglas, $messages);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        if (User::withTrashed()->where('email', $request->input('email'))->exists()) {
            return response()->json(['Error' => 'Ya existe un usuario con ese email.'], 422);
        }

        $datosValidados = $validator->validated();

        $datosValidados['password'] = bcrypt($datosValidados['password']);

        $usuario = User::create($datosValidados);

        return response()->json([
            'message' => 'Usuario creado correctamente',
            'usuario' => $usuario
        ], 200);
    }
}
