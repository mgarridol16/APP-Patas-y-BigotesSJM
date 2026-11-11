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
    $input = $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|unique:users,email',
        'password' => 'required|string|min:8',
    ]);

    // El registro público siempre crea adoptantes; el cliente no elige el rol.
    $input['rol'] = 'adoptante';
    $user = User::create($input);

    $roles = [$user->rol];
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


public function login(Request $request){
    if(Auth::attempt(['email' => $request->email, 'password' => $request->password])){
            $auth = Auth::user();


            $roles = [$auth->rol];
            $tokenResult = $auth->createToken('Token con abilities', $roles);


            $hours = (int) env('SANCTUM_EXPIRATION_HOURS', 1);
            $tokenResult->accessToken->expires_at = now()->addHours($hours);
            $tokenResult->accessToken->save();

            $success = ['id'=> $auth->id,
                        'name'=> $auth->name,
                        'rol' => $auth->rol,
                        'token'=> $tokenResult->plainTextToken,
                        'expires_at' => $tokenResult->accessToken->expires_at == null ? null : $tokenResult->accessToken->expires_at->toDateTimeString()
                        ];



            $email = config('services.mi_conf_correo.mail');

            try {
                Mail::send('vistaCorreo', ['user' => $auth], function ($message) use ($email, $auth) {
                    $message->to($auth->email)
                            ->subject('Hola de nuevo')
                            ->from($email, 'Hola de nuevo' . $auth->name . ' encantado de volverte a ver, logueado correctamente');
                });


            } catch (\Exception $e) {
                return response()->json([
                    "enviado" => false,
                    "mensaje" => "Error al enviar el correo",
                    "error" => $e->getMessage()
                ], 500);
            }

            return response()->json(["success"=>true,"data"=>$success, "mensaje" => "Usuario logeado!"]);

            }else{
                return response()->json(["success" => false, "message" => "Unauthorised"], 401);
            }
    }


public function logout(Request $request)
{
    $request->validate([
        'idUser' => 'required|integer'
    ]);

    $user = Auth::user();


    if ($user && (int)$user->id === (int)$request->idUser) {

        $cantidad = Auth::user()->tokens()->delete();

        return response()->json([
            "success" => true,
            "message" => "Sesión cerrada correctamente"
        ], 200);
    }

    return response()->json([
        "success" => false,
        "message" => "No autorizado: El ID no coincide con el token"
    ], 403);
}


public function resetPassword(Request $request, $idUser){
    $usuarioLogin = Auth::user();

    if($idUser != $usuarioLogin->id){
        return response()->json(["success"=>false, "mensaje" => "Error debes pasar tu id no el de otro usuario!"], 401);
    }

    $contraFea= $usuarioLogin->name;

    $nuevaContrasena = "";
    $numeroAleatorio = rand(0, 100);
    $nuevaContrasena = $contraFea . $numeroAleatorio;


    $usuario = User::find($usuarioLogin->id);
     if ($usuario) {
            $usuario->update([
                'password' => bcrypt($nuevaContrasena)
            ]);

            $email = config('services.mi_conf_correo.mail');

                    try {
                        Mail::send('vistaContrasena', ['user' => $usuario, 'password' => $nuevaContrasena], function ($message) use ($email, $usuario) {
                                    $message->to($usuario->email)
                                    ->subject('Recuperacion contraseña')
                                    ->from($email, 'Hola ' . $usuario->name . ' listo de nuevo para jugar');
                        });

                    

                    } catch (\Exception $e) {
                        return response()->json([
                            "enviado" => false,
                            "mensaje" => "Error al enviar el correo",
                            "error" => $e->getMessage()
                        ], 500);
                    }

            return response()->json(['mensaje' => 'Contraseña cambiada. Te la hemos enviado a tu email (revisa también la carpeta de spam).'], 200);

     }else{
         return response()->json(["success"=>false, "mensaje" => "Error al recuperar contraseña algo no funciono!"], 401);
     }




}

}

