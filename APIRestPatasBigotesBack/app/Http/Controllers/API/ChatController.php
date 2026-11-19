<?php

namespace App\Http\Controllers\API;

use App\Events\MessageSent;
use App\Http\Controllers\Controller;
use App\Models\Mensaje;
use Illuminate\Http\Request;

class ChatController extends Controller
{
    public function send(Request $request)
    {
        $msg = $request->input('message'); // <-- recoge el input
        $from = $request->input('from');

        $mensaje = new Mensaje();
        $mensaje->sala = "chat";
        $mensaje->from = $from;
        $mensaje->texto = $msg;
        $mensaje->save();

        // Emitimos el evento
        event(new MessageSent($msg, $from));

        // Devolvemos confirmación
        return response()->json(['status' => 'ok']);
    }

    public function obtenerMensajes()
    {
        $mensajes = Mensaje::orderBy('id', 'desc')->limit(10)->get();


        return response()->json([
            "success" => true,
            "data" => $mensajes,
        ]);
    }
}
