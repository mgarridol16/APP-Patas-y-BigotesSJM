<?php

namespace Tests\Feature;

use App\Models\Animal;
use App\Models\Instalacion;
use App\Models\Trabajador;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class TareaEnfermeriaTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Sanctum::actingAs(User::create([
            'name' => 'Admin', 'email' => 'admin@example.com', 'password' => 'password', 'rol' => 'admin',
        ]));
    }

    private function animal(string $especie = 'gato'): Animal
    {
        return Animal::create([
            'nombre' => 'Luna', 'especie' => $especie, 'edad' => 3, 'sexo' => 'hembra',
            'fecha_entrada' => '2026-01-01', 'motivo_entrada' => 'Prueba', 'pendiente_ubicacion' => true,
        ]);
    }

    private function trabajador(string $puesto, string $email, string $disponibilidad = 'disponible'): Trabajador
    {
        $usuario = User::create(['name' => 'Prueba', 'email' => $email, 'password' => 'password', 'rol' => $puesto]);
        return Trabajador::create([
            'user_id' => $usuario->id, 'nombre' => 'Prueba', 'tlf' => '600000000', 'puesto' => $puesto,
            'disponibilidad' => $disponibilidad, 'estado' => 'activo',
        ]);
    }

    public function test_enfermeria_admite_cualquier_especie_y_un_solo_animal(): void
    {
        $enfermeria = $this->postJson('/api/instalaciones', [
            'zona' => 'Sala', 'tipo' => 'enfermeria', 'capacidadMax' => 1, 'especie_admitida' => 'perro',
        ])->assertCreated()->assertJsonPath('data.especie_admitida', null)->json('data.id');
        $gato = $this->animal();
        $perro = $this->animal('perro');
        $this->postJson("/api/instalaciones/$enfermeria/animales", ['animal_id' => $gato->id])->assertOk();
        $this->postJson("/api/instalaciones/$enfermeria/animales", ['animal_id' => $perro->id])->assertUnprocessable();
        $this->patchJson("/api/instalaciones/$enfermeria", ['capacidadMax' => 2])->assertUnprocessable();
    }

    public function test_tarea_veterinaria_ocupa_y_libera_enfermeria_y_bloquea_reapertura(): void
    {
        $animal = $this->animal();
        $veterinario = $this->trabajador('veterinario', 'vet@example.com');
        $zona = Instalacion::create(['zona' => 'Gatos', 'especie_admitida' => 'gato', 'capacidadMax' => 2, 'animalesAlojados' => 1]);
        $animal->update(['instalacion_id' => $zona->id, 'pendiente_ubicacion' => false]);
        $enfermeria = Instalacion::create(['zona' => 'Sala', 'tipo' => 'enfermeria', 'capacidadMax' => 1]);
        $datos = [
            'tipo_tarea' => 'veterinario', 'categoria' => 'preventiva_salud_publica',
            'animal_id' => $animal->id, 'instalacion_id' => $enfermeria->id, 'trabajador_asignado_id' => $veterinario->id,
        ];
        $id = $this->postJson('/api/tareas', $datos)->assertCreated()->json('data.id');
        $this->assertDatabaseHas('animals', ['id' => $animal->id, 'instalacion_id' => $enfermeria->id, 'pendiente_ubicacion' => false]);
        $this->assertDatabaseHas('instalaciones', ['id' => $zona->id, 'animalesAlojados' => 0]);
        $this->assertDatabaseHas('instalaciones', ['id' => $enfermeria->id, 'animalesAlojados' => 1]);
        $this->getJson('/api/tareas/opciones')->assertJsonCount(0, 'data.animales')->assertJsonCount(0, 'data.trabajadores');
        $this->postJson('/api/tareas', $datos)->assertUnprocessable();
        $this->deleteJson("/api/instalaciones/{$enfermeria->id}/animales/{$animal->id}")->assertUnprocessable();
        $this->patchJson("/api/tareas/$id/estado", ['estado' => 'en_progreso'])->assertOk();
        $this->getJson('/api/tareas/opciones')->assertJsonCount(0, 'data.animales');
        $this->patchJson("/api/tareas/$id/estado", ['estado' => 'finalizada'])->assertOk();
        $this->assertDatabaseHas('animals', ['id' => $animal->id, 'instalacion_id' => null, 'pendiente_ubicacion' => true]);
        $this->assertDatabaseHas('instalaciones', ['id' => $enfermeria->id, 'animalesAlojados' => 0]);
        $this->assertDatabaseHas('trabajadores', ['id' => $veterinario->id, 'disponibilidad' => 'disponible']);
        $this->patchJson("/api/tareas/$id/estado", ['estado' => 'pendiente'])->assertUnprocessable();
    }

    public function test_se_puede_atender_un_animal_que_ya_esta_en_enfermeria(): void
    {
        $animal = $this->animal();
        $veterinario = $this->trabajador('veterinario', 'vet@example.com');
        $enfermeria = Instalacion::create(['zona' => 'Sala', 'tipo' => 'enfermeria', 'capacidadMax' => 1]);
        $this->postJson("/api/instalaciones/{$enfermeria->id}/animales", ['animal_id' => $animal->id])->assertOk();
        $this->postJson('/api/tareas', [
            'tipo_tarea' => 'veterinario', 'categoria' => 'preventiva_salud_publica',
            'animal_id' => $animal->id, 'instalacion_id' => $enfermeria->id, 'trabajador_asignado_id' => $veterinario->id,
        ])->assertCreated();
        $this->assertDatabaseHas('instalaciones', ['id' => $enfermeria->id, 'animalesAlojados' => 1]);
    }

    public function test_rechaza_enfermeria_ocupada_y_trabajadores_no_disponibles_o_de_otro_puesto(): void
    {
        $animal = $this->animal();
        $ocupado = $this->trabajador('veterinario', 'ocupado@example.com', 'noDisponible');
        $personal = $this->trabajador('personal', 'personal@example.com');
        $libre = $this->trabajador('veterinario', 'libre@example.com');
        $enfermeria = Instalacion::create(['zona' => 'Sala', 'tipo' => 'enfermeria', 'capacidadMax' => 1]);
        $datos = [
            'tipo_tarea' => 'veterinario', 'categoria' => 'preventiva_salud_publica',
            'animal_id' => $animal->id, 'instalacion_id' => $enfermeria->id,
        ];
        $this->postJson('/api/tareas', $datos + ['trabajador_asignado_id' => $ocupado->id])->assertUnprocessable();
        $this->postJson('/api/tareas', $datos + ['trabajador_asignado_id' => $personal->id])->assertUnprocessable();
        $enfermeria->update(['animalesAlojados' => 1]);
        $this->postJson('/api/tareas', $datos + ['trabajador_asignado_id' => $libre->id])->assertUnprocessable();
        $this->assertDatabaseHas('trabajadores', ['id' => $libre->id, 'disponibilidad' => 'disponible']);
    }

    public function test_limpieza_solo_asigna_personal_y_urgencias_exige_dos_trabajadores_distintos(): void
    {
        $animal = $this->animal();
        $veterinario = $this->trabajador('veterinario', 'vet@example.com');
        $veterinario2 = $this->trabajador('veterinario', 'vet2@example.com');
        $personal = $this->trabajador('personal', 'personal@example.com');
        $enfermeria = Instalacion::create(['zona' => 'Sala', 'tipo' => 'enfermeria', 'capacidadMax' => 1]);
        $limpieza = ['tipo_tarea' => 'limpieza', 'categoria' => 'lavanderia_materiales', 'instalacion_id' => $enfermeria->id];
        $this->postJson('/api/tareas', $limpieza + ['trabajador_asignado_id' => $veterinario->id])->assertUnprocessable();
        $this->postJson('/api/tareas', $limpieza + ['trabajador_asignado_id' => $personal->id])->assertCreated();
        $urgencia = [
            'tipo_tarea' => 'veterinario', 'categoria' => 'urgencias_criticos',
            'animal_id' => $animal->id, 'instalacion_id' => $enfermeria->id, 'trabajador_asignado_id' => $veterinario->id,
        ];
        $this->postJson('/api/tareas', $urgencia)->assertUnprocessable();
        $this->postJson('/api/tareas', $urgencia + ['trabajador_secundario_id' => $veterinario2->id])->assertCreated();
        $this->postJson('/api/tareas/generar-revisiones')->assertUnprocessable();
    }

    public function test_no_se_reabre_una_limpieza_si_su_trabajadora_ya_tiene_otra_tarea(): void
    {
        $personal = $this->trabajador('personal', 'personal@example.com');
        $zona = Instalacion::create(['zona' => 'Sala', 'capacidadMax' => 1]);
        $datos = [
            'tipo_tarea' => 'limpieza', 'categoria' => 'lavanderia_materiales',
            'instalacion_id' => $zona->id, 'trabajador_asignado_id' => $personal->id,
        ];
        $primera = $this->postJson('/api/tareas', $datos)->assertCreated()->json('data.id');
        $this->patchJson("/api/tareas/$primera/estado", ['estado' => 'finalizada'])->assertOk();
        $segunda = $this->postJson('/api/tareas', $datos)->assertCreated()->json('data.id');

        $this->patchJson("/api/tareas/$primera/estado", ['estado' => 'pendiente'])->assertUnprocessable();
        $this->assertDatabaseHas('tareas', ['id' => $primera, 'estado' => 'finalizada']);
        $this->patchJson("/api/tareas/$segunda/estado", ['estado' => 'finalizada'])->assertOk();
        $this->patchJson("/api/tareas/$primera/estado", ['estado' => 'pendiente'])->assertOk();
        $this->assertDatabaseHas('trabajadores', ['id' => $personal->id, 'disponibilidad' => 'noDisponible']);
    }

    public function test_limpieza_sin_categoria_muestra_solo_zonas_disponibles(): void
    {
        $personal = $this->trabajador('personal', 'personal@example.com');
        $otroPersonal = $this->trabajador('personal', 'personal2@example.com');
        $libre = Instalacion::create(['zona' => 'Libre', 'capacidadMax' => 1]);
        $ocupada = Instalacion::create(['zona' => 'Ocupada', 'capacidadMax' => 1]);
        $inactiva = Instalacion::create(['zona' => 'Inactiva', 'capacidadMax' => 1, 'activa' => false]);
        $revision = Instalacion::create(['zona' => 'Revisión', 'capacidadMax' => 1, 'estadoManteniemiento' => 'Revisión']);
        $datos = ['tipo_tarea' => 'limpieza', 'instalacion_id' => $ocupada->id, 'trabajador_asignado_id' => $personal->id];

        $tarea = $this->postJson('/api/tareas', $datos)->assertCreated()
            ->assertJsonPath('data.categoria', 'limpieza_general')
            ->assertJsonPath('data.requiere_dos_trabajadores', false)
            ->json('data.id');
        $opciones = $this->getJson('/api/tareas/opciones')->assertOk()->json('data.instalaciones_limpieza');
        $this->assertSame([$libre->id], array_column($opciones, 'id'));
        $this->postJson('/api/tareas', ['tipo_tarea' => 'limpieza', 'instalacion_id' => $ocupada->id, 'trabajador_asignado_id' => $otroPersonal->id])->assertUnprocessable();
        $this->postJson('/api/tareas', ['tipo_tarea' => 'limpieza', 'instalacion_id' => $inactiva->id, 'trabajador_asignado_id' => $otroPersonal->id])->assertUnprocessable();
        $this->postJson('/api/tareas', ['tipo_tarea' => 'limpieza', 'instalacion_id' => $revision->id, 'trabajador_asignado_id' => $otroPersonal->id])->assertUnprocessable();
        $this->patchJson("/api/tareas/$tarea/estado", ['estado' => 'en_progreso'])->assertOk();
        $this->getJson('/api/tareas/opciones')->assertJsonCount(1, 'data.instalaciones_limpieza');
        $this->patchJson("/api/tareas/$tarea/estado", ['estado' => 'finalizada'])->assertOk();
        $this->getJson('/api/tareas/opciones')->assertJsonCount(2, 'data.instalaciones_limpieza');
        $datos['categoria'] = 'cuarentena_enfermeria';
        $this->postJson('/api/tareas', $datos + ['trabajador_secundario_id' => $otroPersonal->id])->assertUnprocessable();
        $this->postJson('/api/tareas', $datos)->assertCreated()
            ->assertJsonPath('data.categoria', 'limpieza_general')
            ->assertJsonPath('data.trabajador_secundario_id', null);
    }

    public function test_no_se_reabre_limpieza_si_la_zona_tiene_otra_limpieza(): void
    {
        $personal = $this->trabajador('personal', 'personal@example.com');
        $otroPersonal = $this->trabajador('personal', 'personal2@example.com');
        $zona = Instalacion::create(['zona' => 'Sala', 'capacidadMax' => 1]);
        $datos = ['tipo_tarea' => 'limpieza', 'instalacion_id' => $zona->id];

        $primera = $this->postJson('/api/tareas', $datos + ['trabajador_asignado_id' => $personal->id])->assertCreated()->json('data.id');
        $this->patchJson("/api/tareas/$primera/estado", ['estado' => 'finalizada'])->assertOk();
        $this->postJson('/api/tareas', $datos + ['trabajador_asignado_id' => $otroPersonal->id])->assertCreated();
        $this->patchJson("/api/tareas/$primera/estado", ['estado' => 'pendiente'])->assertUnprocessable();
        $this->assertDatabaseHas('trabajadores', ['id' => $personal->id, 'disponibilidad' => 'disponible']);
    }
}
