<?php

namespace Tests\Feature;

use App\Models\Instalacion;
use App\Models\Trabajador;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class TareaFechaTest extends TestCase
{
    use RefreshDatabase;

    public function test_limpieza_usa_la_fecha_de_la_instalacion_y_actualiza_las_fechas_al_finalizar(): void
    {
        Sanctum::actingAs(User::create([
            'name' => 'Admin',
            'email' => 'admin@example.com',
            'password' => 'password',
            'rol' => 'admin',
        ]));
        $usuario = User::create([
            'name' => 'Personal',
            'email' => 'personal@example.com',
            'password' => 'password',
            'rol' => 'personal',
        ]);
        Trabajador::create([
            'user_id' => $usuario->id,
            'nombre' => 'Personal',
            'tlf' => '600000000',
            'puesto' => 'personal',
            'disponibilidad' => 'disponible',
            'estado' => 'activo',
        ]);
        $instalacion = Instalacion::create([
            'zona' => 'Prueba',
            'capacidadMax' => 5,
            'fechaProximaLimpieza' => '2026-11-25',
        ]);

        $respuesta = $this->postJson('/api/tareas', [
            'tipo_tarea' => 'limpieza',
            'categoria' => 'lavanderia_materiales',
            'instalacion_id' => $instalacion->id,
        ]);
        $respuesta->assertCreated()->assertJsonPath('data.fecha_programada', '2026-11-25');

        $this->patchJson('/api/tareas/' . $respuesta->json('data.id') . '/estado', [
            'estado' => 'finalizada',
        ])->assertOk();

        $this->assertDatabaseHas('instalaciones', [
            'id' => $instalacion->id,
            'fechaUltimaLimpieza' => now()->toDateString(),
            'fechaProximaLimpieza' => now()->addDays(3)->toDateString(),
        ]);
    }
}
