<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Trabajador;
use App\Models\Turno;
use Illuminate\Support\Facades\Validator;


class TurnoController extends Controller
{

    public function obtenerTurnos()
    {
        $trabajadores = Trabajador::with('turnos')->get();

        return response()->json([
            'data' => $trabajadores
        ], 200);
    }


    public function asignarTurno(Request $request)
    {

        $reglas = [
            'personal_id'    => 'required|integer|exists:trabajadores,id',
            'dia_semana'     => 'required|in:Lunes,Martes,Miercoles,Jueves,Viernes,Sabado,Domingo',
            'horario_inicio' => 'required',
            'horario_fin'    => 'required'
        ];

        $messages = [
            'required'        => 'El campo :attribute es obligatorio.',
            'exists'          => 'El trabajador no existe.',
            'dia_semana.in'   => 'El campo :attribute solo puede ser un día de la semana.'
        ];

        $validator = Validator::make($request->all(), $reglas, $messages);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $datosValidados = $validator->validated();

        $trabajador = Trabajador::find($datosValidados['personal_id']);

        $errorDisponibilidad = $this->comprobarDisponibilidad($trabajador);

        if ($errorDisponibilidad) {
            return response()->json(['Error' => $errorDisponibilidad], 422);
        }

        if (Turno::where('personal_id', $trabajador->id)->where('dia_semana', $datosValidados['dia_semana'])->exists()) {
            return response()->json(['Error' => 'El trabajador ya tiene un turno asignado ese día.'], 422);
        }

        if ($datosValidados['horario_inicio'] >= $datosValidados['horario_fin']) {
            return response()->json(['Error' => 'La hora de inicio debe ser anterior a la hora de fin.'], 422);
        }

        $turno = Turno::create($datosValidados);

        return response()->json([
            'message' => 'Turno asignado correctamente',
            'turno'   => $turno
        ], 201);
    }


    public function editarTurno(Request $request, $idTurno)
    {

        $turno = Turno::find($idTurno);

        if (!$turno) {
            return response()->json(['Error' => 'El turno no existe'], 404);
        }

        $reglas = [
            'dia_semana'     => 'required|in:Lunes,Martes,Miercoles,Jueves,Viernes,Sabado,Domingo',
            'horario_inicio' => 'required',
            'horario_fin'    => 'required'
        ];

        $messages = [
            'required'        => 'El campo :attribute es obligatorio.',
            'dia_semana.in'   => 'El campo :attribute solo puede ser un día de la semana.'
        ];

        $validator = Validator::make($request->all(), $reglas, $messages);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $datosValidados = $validator->validated();

        $errorDisponibilidad = $this->comprobarDisponibilidad($turno->personal);

        if ($errorDisponibilidad) {
            return response()->json(['Error' => $errorDisponibilidad], 422);
        }

        $consulta = Turno::where('id', '!=', $turno->id)
            ->where('personal_id', $turno->personal_id)
            ->where('dia_semana', $datosValidados['dia_semana']);

        if ($consulta->exists()) {
            return response()->json(['Error' => 'El trabajador ya tiene un turno asignado ese día.'], 422);
        }

        $horaInicio = $datosValidados['horario_inicio'];
        $horaFin = $datosValidados['horario_fin'];

        if ($horaInicio >= $horaFin) {
            return response()->json(['Error' => 'La hora de inicio debe ser anterior a la hora de fin.'], 422);
        }

        $turno->update($datosValidados);

        return response()->json([
            'message' => 'Turno actualizado correctamente',
            'turno'   => $turno->fresh()
        ], 200);
    }


    public function eliminarTurno(Request $request, $idTurno)
    {

        $turno = Turno::find($idTurno);

        if (!$turno) {
            return response()->json(['Error' => 'El turno no existe'], 404);
        }

        $turno->delete();

        return response()->json([
            'message' => 'Turno eliminado correctamente'
        ], 200);
    }


    private function comprobarDisponibilidad(Trabajador $trabajador)
    {
        if (!$trabajador) {
            return 'El trabajador no existe.';
        }

        if ($trabajador->estado !== 'activo') {
            return 'No se pueden modificar los turnos: el trabajador está desactivado.';
        }

        if ($trabajador->disponibilidad !== 'disponible') {
            return 'No se pueden modificar los turnos: el trabajador está ' . $trabajador->disponibilidad . '.';
        }

        return null;
    }
}
