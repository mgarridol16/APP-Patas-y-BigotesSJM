<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\DB;


class AuthController extends Controller
{

public function register(Request $request)
{

    $us = User::where('email',$request->email)->first();
    if(!empty($us->email)) {
        return response()->json(["success"=>false, "message" =>"ya hay un usuario registrado"]);
    }

    $input = $request->all();
    $input['password'] = bcrypt($input['password']);
    $user = User::create($input);


    $roles = [$user->rol ?? 'user'];
    $tokenResult = $user->createToken('LaravelSanctumAuth', $roles);
    // Actualizar expiración
    $hours = (int) env('SANCTUM_EXPIRATION_HOURS', 1);
    $tokenResult->accessToken->expires_at = now()->addHours($hours);
    $tokenResult->accessToken->save();

    $success = [
    'id' => $user->id,
    'name' => $user->name,
    'token' => $tokenResult->plainTextToken,
    'expires_at' => $tokenResult->accessToken->expires_at ==null ? null: $tokenResult->accessToken->expires_at->toDateTimeString()
    ];


    $email = config('services.mi_conf_correo.mail'); // Obtener el correo desde config/services.php

        try {
            Mail::send('vistaCorreo', ['user' => $user], function ($message) use ($email, $user) {
                        $message->to($user->email)
                        ->subject('Bienvenido')
                        ->from($email, 'Hola ' . $user->name . ' bienvenido a Patas & Bigotes');
            });

            // Si llegamos aquí sin excepción, el envío fue correcto

        } catch (\Exception $e) {
            return response()->json([
                "enviado" => false,
                "mensaje" => "Error al enviar el correo",
                "error" => $e->getMessage()
            ], 500);
        }

    return response()->json(["success"=>true,"data"=>$success,"mensaje" => "Usuario Registrado correctamente!"]);
}
}
