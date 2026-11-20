<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Animal;
use App\Models\Instalacion;
use App\Models\Tarea;
use App\Models\Trabajador;
use Illuminate\Http\Request;

class TareaController extends Controller
{
    private const CATEGORIAS_VETERINARIA = [
        'urgencias_criticos',
        'diagnostico_tratamiento',
        'preventiva_salud_publica',
        'asesoramiento_seguimiento_gestion',
    ];

    public function crearTarea(Request $request)
    {
        $respuestaAutorizacion = $this->autorizarGestionTareas($request);
        if ($respuestaAutorizacion !== null) {
            return $respuestaAutorizacion;
        }

        $validated = $request->validate([
            'tipo_tarea' => 'required|in:veterinario,limpieza',
            'categoria' => 'required_if:tipo_tarea,veterinario|nullable|string|max:255',
            'animal_id' => 'nullable|integer|exists:animals,id',
            'instalacion_id' => 'nullable|integer|exists:instalaciones,id',
            'trabajador_asignado_id' => 'nullable|integer|exists:trabajadores,id',
            'trabajador_secundario_id' => 'nullable|integer|different:trabajador_asignado_id|exists:trabajadores,id',
            'fecha_programada' => 'nullable|date',
            'observaciones' => 'nullable|string',
        ]);

        $tipo = $validated['tipo_tarea'];
        $categoria = $tipo === 'limpieza'
            ? 'limpieza_general'
            : $this->normalizarCategoria($validated['categoria']);
        if ($categoria === null) {
            return response()->json(['Error' => 'La categoría de la tarea no es válida para este tipo.'], 422);
        }
        $prioridad = $this->prioridadPorCategoria($tipo, $categoria);
        $requiereDos = $prioridad === 'maxima';

        if ($tipo === 'veterinario' && empty($validated['animal_id'])) {
            return response()->json(['Error' => 'Las tareas veterinarias requieren un animal.'], 422);
        }
        if (empty($validated['instalacion_id'])) {
            return response()->json(['Error' => $tipo === 'veterinario' ? 'Selecciona una enfermería.' : 'Las tareas de limpieza requieren una instalación.'], 422);
        }
        if ($tipo === 'limpieza' && !$this->instalacionesParaLimpieza()->contains('id', $validated['instalacion_id'])) {
            return response()->json(['Error' => 'La instalación no está disponible para limpieza.'], 422);
        }

        $animal = null;
        $enfermeria = null;
        if ($tipo === 'veterinario') {
            $animal = Animal::find($validated['animal_id']);
            $enfermeria = Instalacion::find($validated['instalacion_id']);
            if ($animal === null) {
                return response()->json(['Error' => 'El animal no existe.'], 404);
            }
            if (Tarea::where('tipo_tarea', 'veterinario')->where('animal_id', $animal->id)
                ->whereIn('estado', ['pendiente', 'en_progreso'])->exists()) {
                return response()->json(['Error' => 'El animal ya tiene una tarea veterinaria pendiente o en progreso.'], 422);
            }
            $yaEnEnfermeria = $enfermeria && (int) $animal->instalacion_id === $enfermeria->id;
            if (!$enfermeria || $enfermeria->tipo !== 'enfermeria' || !$enfermeria->activa
                || ($enfermeria->animalesAlojados >= 1 && !$yaEnEnfermeria)
                || \Illuminate\Support\Str::lower(\Illuminate\Support\Str::ascii(trim($enfermeria->estadoManteniemiento ?? ''))) === 'revision') {
                return response()->json(['Error' => 'La enfermería no está disponible.'], 422);
            }
        }

        $fechaProgramada = $this->resolverFechaProgramada(
            $tipo,
            $validated['fecha_programada'] ?? null,
            $validated['instalacion_id'] ?? null
        );

        [$principal, $secundario] = $this->asignarTrabajadoresDisponibles(
            $tipo,
            $requiereDos,
            $validated['trabajador_asignado_id'] ?? null,
            $validated['trabajador_secundario_id'] ?? null
        );
        if ($principal === null && $secundario === null) {
            return response()->json(['Error' => 'No hay suficientes trabajadores libres para esta tarea.'], 422);
        }

        foreach (array_filter([$principal, $secundario]) as $trabajador) {
            $trabajador->disponibilidad = 'noDisponible';
            $trabajador->save();
        }

        if ($animal !== null) {
            if (!$yaEnEnfermeria) {
                $zonaAnterior = Instalacion::find($animal->instalacion_id);
                if ($zonaAnterior !== null && $zonaAnterior->animalesAlojados > 0) {
                    $zonaAnterior->decrement('animalesAlojados');
                }
                $enfermeria->increment('animalesAlojados');
            }
            $animal->instalacion_id = $enfermeria->id;
            $animal->pendiente_ubicacion = false;
            $animal->save();
        }

        $tarea = Tarea::create([
            'tipo_tarea' => $tipo,
            'categoria' => $categoria,
            'prioridad' => $prioridad,
            'requiere_dos_trabajadores' => $requiereDos,
            'animal_id' => $validated['animal_id'] ?? null,
            'instalacion_id' => $validated['instalacion_id'] ?? null,
            'trabajador_asignado_id' => $principal?->id,
            'trabajador_secundario_id' => $secundario?->id,
            'fecha_programada' => $fechaProgramada,
            'observaciones' => $validated['observaciones'] ?? null,
            'estado' => 'pendiente',
        ]);

        return response()->json([
            'data' => $tarea->load(['animal', 'instalacion', 'trabajadorPrincipal', 'trabajadorSecundario']),
            'message' => 'Tarea creada correctamente.',
        ], 201);
    }

    public function opciones(Request $request)
    {
        $respuestaAutorizacion = $this->autorizarGestionTareas($request);
        if ($respuestaAutorizacion !== null) {
            return $respuestaAutorizacion;
        }

        return response()->json(['data' => [
            'animales' => Animal::whereDoesntHave('tareasVeterinarias', function ($query) {
                $query->whereIn('estado', ['pendiente', 'en_progreso']);
            })->get(['id', 'nombre', 'especie', 'instalacion_id']),
            'trabajadores' => $this->trabajadoresDisponibles()->get(['id', 'nombre', 'puesto']),
            'instalaciones_limpieza' => $this->instalacionesParaLimpieza(),
        ]]);
    }

    public function listarTareas(Request $request)
    {
        $respuestaAutorizacion = $this->autorizarLecturaTareas($request);
        if ($respuestaAutorizacion !== null) {
            return $respuestaAutorizacion;
        }

        

        $query = Tarea::with(['animal', 'instalacion', 'trabajadorPrincipal', 'trabajadorSecundario'])
            ->orderByRaw("FIELD(estado, 'pendiente', 'en_progreso', 'finalizada')")
            ->orderByRaw("FIELD(prioridad, 'maxima', 'media', 'baja')")
            ->orderBy('fecha_programada');

        if ($request->filled('estado')) {
            $request->validate(['estado' => 'in:pendiente,en_progreso,finalizada']);
            $query->where('estado', $request->input('estado'));
        }

        return response()->json([
            'data' => $query->get(),
        ]);
    }

    public function obtenerTarea(Request $request, int $id)
    {
        $respuestaAutorizacion = $this->autorizarLecturaTareas($request);
        if ($respuestaAutorizacion !== null) {
            return $respuestaAutorizacion;
        }

        $tarea = Tarea::with(['animal', 'instalacion', 'trabajadorPrincipal', 'trabajadorSecundario'])->find($id);
        if ($tarea === null) {
            return response()->json(['Error' => 'La tarea no existe.'], 404);
        }
        return response()->json(['data' => $tarea]);
    }

    public function updateEstado(Request $request, int $id)
    {
        $respuestaAutorizacion = $this->autorizarCambioEstado($request);
        if ($respuestaAutorizacion !== null) {
            return $respuestaAutorizacion;
        }

        $validated = $request->validate([
            'estado' => 'required|in:pendiente,en_progreso,finalizada',
        ]);

        $tarea = Tarea::find($id);
        if ($tarea === null) {
            return response()->json(['Error' => 'La tarea no existe.'], 404);
        }
        if ($tarea->tipo_tarea === 'veterinario' && $tarea->estado === 'finalizada' && $validated['estado'] !== 'finalizada') {
            return response()->json(['Error' => 'No se puede reabrir una tarea veterinaria finalizada.'], 422);
        }
        if ($tarea->tipo_tarea === 'limpieza' && $tarea->estado === 'finalizada'
            && $validated['estado'] !== 'finalizada'
            && !$this->instalacionesParaLimpieza()->contains('id', $tarea->instalacion_id)) {
            return response()->json(['Error' => 'La instalación no está disponible para limpieza.'], 422);
        }
        $estadoAnterior = $tarea->estado;
        $nuevoEstado = $validated['estado'];

        if ($estadoAnterior === 'finalizada' && $nuevoEstado !== 'finalizada') {
            $ids = array_filter([$tarea->trabajador_asignado_id, $tarea->trabajador_secundario_id]);
            $trabajadores = $this->trabajadoresDisponibles()->whereIn('id', $ids)->get();
            if ($trabajadores->count() !== count($ids)) {
                return response()->json(['Error' => 'Los trabajadores de esta tarea ya no están disponibles.'], 422);
            }
            foreach ($trabajadores as $trabajador) {
                $trabajador->disponibilidad = 'noDisponible';
                $trabajador->save();
            }
        }

        $tarea->estado = $nuevoEstado;
        if ($nuevoEstado === 'en_progreso' && $tarea->fecha_hora_inicio === null) {
            $tarea->fecha_hora_inicio = now();
        }
        if ($nuevoEstado === 'finalizada') {
            $tarea->fecha_hora_finalizacion_real = now();
        } else {
            $tarea->fecha_hora_finalizacion_real = null;
        }
        $tarea->save();

        if ($estadoAnterior !== 'finalizada' && $nuevoEstado === 'finalizada') {
            $this->accionesTrasFinalizacion($tarea);
        }

        return response()->json([
            'data' => $tarea->load(['animal', 'instalacion', 'trabajadorPrincipal', 'trabajadorSecundario']),
            'message' => 'Estado de la tarea actualizado.',
        ]);
    }

    public function generarRevisionesVeterinarias(Request $request)
    {
        $respuestaAutorizacion = $this->autorizarGestionTareas($request);
        if ($respuestaAutorizacion !== null) {
            return $respuestaAutorizacion;
        }

        return response()->json(['Error' => 'Las revisiones veterinarias deben crearse manualmente eligiendo enfermería y trabajadores.'], 422);
    }

    private function accionesTrasFinalizacion(Tarea $tarea): void
    {
        $this->marcarTrabajadoresComoDisponibles($tarea);

        if ($tarea->tipo_tarea === 'veterinario' && $tarea->animal_id !== null) {
            $animal = Animal::find($tarea->animal_id);
            if ($animal !== null) {
                $instalacion = Instalacion::find($animal->instalacion_id);
                if ($instalacion !== null && $instalacion->tipo === 'enfermeria') {
                    if ($instalacion->animalesAlojados > 0) {
                        $instalacion->decrement('animalesAlojados');
                    }
                    $animal->instalacion_id = null;
                    $animal->pendiente_ubicacion = true;
                }
                $hoy = new \DateTimeImmutable('today');
                $animal->fecha_ultima_revision_veterinaria = $hoy->format('Y-m-d');
                $animal->fecha_proxima_revision_veterinaria = $hoy
                    ->modify('+' . $this->intervaloRevisionSegunEdad((int) $animal->edad) . ' days')
                    ->format('Y-m-d');
                $animal->save();
            }
        }

        if ($tarea->tipo_tarea === 'limpieza' && $tarea->instalacion_id !== null) {
            $instalacion = Instalacion::find($tarea->instalacion_id);
            if ($instalacion !== null) {
                $hoy = new \DateTimeImmutable('today');
                $instalacion->fechaUltimaLimpieza = $hoy->format('Y-m-d');
                $instalacion->fechaProximaLimpieza = $hoy
                    ->modify('+' . $this->diasProximaLimpieza($tarea->prioridad) . ' days')
                    ->format('Y-m-d');
                $instalacion->save();
            }
        }
    }

    private function marcarTrabajadoresComoDisponibles(Tarea $tarea): void
    {
        $ids = array_filter([$tarea->trabajador_asignado_id, $tarea->trabajador_secundario_id]);
        foreach ($ids as $id) {
            $trabajador = Trabajador::find($id);
            if ($trabajador !== null) {
                $trabajador->disponibilidad = 'disponible';
                $trabajador->save();
            }
        }
    }

    private function resolverFechaProgramada(string $tipo, ?string $fecha, ?int $instalacionId): string
    {
        if ($fecha !== null) {
            return (new \DateTimeImmutable($fecha))->format('Y-m-d');
        }

        if ($tipo === 'limpieza' && $instalacionId !== null) {
            $instalacion = Instalacion::find($instalacionId);
            if ($instalacion !== null && !empty($instalacion->fechaProximaLimpieza)) {
                return $instalacion->fechaProximaLimpieza->format('Y-m-d');
            }
        }

        return (new \DateTimeImmutable('today'))->format('Y-m-d');
    }

    private function trabajadoresDisponibles()
    {
        return Trabajador::where('estado', 'activo')
            ->where('disponibilidad', 'disponible')
            ->whereDoesntHave('tareasPrincipales', fn ($query) => $query->whereIn('estado', ['pendiente', 'en_progreso']))
            ->whereDoesntHave('tareasSecundarias', fn ($query) => $query->whereIn('estado', ['pendiente', 'en_progreso']));
    }

    private function instalacionesParaLimpieza()
    {
        $ocupadas = Tarea::where('tipo_tarea', 'limpieza')
            ->whereIn('estado', ['pendiente', 'en_progreso'])
            ->whereNotNull('instalacion_id')
            ->select('instalacion_id');

        return Instalacion::where('activa', true)->whereNotIn('id', $ocupadas)->get()
            ->filter(function ($instalacion) {
                $mantenimiento = \Illuminate\Support\Str::lower(
                    \Illuminate\Support\Str::ascii(trim($instalacion->estadoManteniemiento ?? ''))
                );
                return $mantenimiento !== 'revision';
            })->values();
    }

    private function asignarTrabajadoresDisponibles(string $tipo, bool $requiereDos, ?int $principalId = null, ?int $secundarioId = null): array
    {
        $query = $this->trabajadoresDisponibles()->where('puesto', $tipo === 'veterinario' ? 'veterinario' : 'personal');
        $necesarios = $requiereDos ? 2 : 1;
        if ($principalId !== null || $secundarioId !== null) {
            if ($principalId === null || ($requiereDos && $secundarioId === null) || (!$requiereDos && $secundarioId !== null)) {
                return [null, null];
            }
            $trabajadores = $query->whereIn('id', array_filter([$principalId, $secundarioId]))->get()->keyBy('id');
            if ($trabajadores->count() !== $necesarios) {
                return [null, null];
            }
            return [$trabajadores->get($principalId), $secundarioId === null ? null : $trabajadores->get($secundarioId)];
        }

        $trabajadores = $query->orderBy('id')->limit($necesarios)->get();

        if ($trabajadores->count() < $necesarios) {
            return [null, null];
        }

        return [
            $trabajadores->get(0),
            $trabajadores->get(1),
        ];
    }

    private function normalizarCategoria(string $categoria): ?string
    {
        $clave = mb_strtolower(trim($categoria));
        $clave = str_replace(['á', 'é', 'í', 'ó', 'ú'], ['a', 'e', 'i', 'o', 'u'], $clave);
        $clave = str_replace(['-', '/'], '_', $clave);
        $clave = preg_replace('/\s+/', '_', $clave);
        $clave = preg_replace('/_+/', '_', $clave);

        $alias = [
            'urgencias_y_cuidados_criticos' => 'urgencias_criticos',
            'urgencias_cuidados_criticos' => 'urgencias_criticos',
            'diagnostico_y_tratamiento_medico' => 'diagnostico_tratamiento',
            'medicina_preventiva_y_salud_publica' => 'preventiva_salud_publica',
            'asesoramiento_seguimiento_y_gestion' => 'asesoramiento_seguimiento_gestion',
        ];

        if (array_key_exists($clave, $alias)) {
            $clave = $alias[$clave];
        }

        if (!in_array($clave, self::CATEGORIAS_VETERINARIA, true)) {
            return null;
        }

        return $clave;
    }

    private function prioridadPorCategoria(string $tipo, string $categoria): string
    {
        if ($tipo === 'veterinario') {
            return match ($categoria) {
                'urgencias_criticos' => 'maxima',
                'diagnostico_tratamiento', 'preventiva_salud_publica' => 'media',
                default => 'baja',
            };
        }

        return 'media';
    }

    private function intervaloRevisionSegunEdad(int $edad): int
    {
        if ($edad <= 4) {
            return 4;
        }
        if ($edad <= 8) {
            return 2;
        }

        return 1;
    }

    private function diasProximaLimpieza(string $prioridad): int
    {
        return match ($prioridad) {
            'maxima' => 1,
            'media' => 3,
            default => 7,
        };
    }

    private function autorizarGestionTareas(Request $request): mixed
    {
        $rol = $request->user()?->rol;
        if (!in_array($rol, ['admin', 'administrador'], true)) {
            return response()->json(['Error' => 'No tienes permisos para gestionar tareas.'], 403);
        }

        return null;
    }

    private function autorizarLecturaTareas(Request $request): mixed
    {
        $rol = $request->user()?->rol;
        if (!in_array($rol, ['admin', 'administrador', 'veterinario', 'personal'], true)) {
            return response()->json(['Error' => 'No tienes permisos para consultar tareas.'], 403);
        }

        return null;
    }

    private function autorizarCambioEstado(Request $request): mixed
    {
        $rol = $request->user()?->rol;
        if (!in_array($rol, ['admin', 'administrador', 'veterinario'], true)) {
            return response()->json(['Error' => 'No tienes permisos para cambiar el estado de tareas.'], 403);
        }

        return null;
    }
}
