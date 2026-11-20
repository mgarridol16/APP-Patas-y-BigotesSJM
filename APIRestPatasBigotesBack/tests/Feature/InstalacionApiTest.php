<?php

namespace Tests\Feature;

use App\Models\Instalacion;
use App\Models\Animal;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Schema;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class InstalacionApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Sanctum::actingAs(User::create([
            'name' => 'Administradora',
            'email' => 'admin@example.com',
            'password' => 'password',
            'rol' => 'administrador',
        ]));
    }

    public function test_it_creates_an_installation_with_only_the_requested_fields(): void
    {
        $this->assertEqualsCanonicalizing([
            'id',
            'zona',
            'tipo',
            'especie_admitida',
            'capacidadMax',
            'animalesAlojados',
            'activa',
            'estadoLimpieza',
            'estadoManteniemiento',
            'observaciones',
            'fechaUltimaLimpieza',
            'fechaProximaLimpieza',
        ], Schema::getColumnListing('instalaciones'));

        $response = $this->postJson('/api/instalaciones', [
            'zona' => 'perros',
            'capacidadMax' => 4,
            'estadoManteniemiento' => 'Óptimo',
            'observaciones' => 'Revisión mensual',
            'fechaUltimaLimpieza' => '2026-06-01',
        ]);

        $response
            ->assertCreated()
            ->assertJsonPath('data.id', 1)
            ->assertJsonPath('data.zona', 'perros')
            ->assertJsonPath('data.capacidadMax', 4)
            ->assertJsonPath('data.animalesAlojados', 0)
            ->assertJsonPath('data.activa', true)
            ->assertJsonPath('data.estadoManteniemiento', 'Óptimo')
            ->assertJsonPath('data.fechaUltimaLimpieza', '2026-06-01')
            ->assertJsonMissingPath('data.identificador')
            ->assertJsonMissingPath('data.created_at')
            ->assertJsonMissingPath('data.updated_at');

        $this->assertDatabaseHas('instalaciones', [
            'id' => 1,
            'zona' => 'perros',
            'capacidadMax' => 4,
            'animalesAlojados' => 0,
            'estadoManteniemiento' => 'Óptimo',
        ]);
    }

    public function test_a_non_administrator_cannot_create_an_installation(): void
    {
        Sanctum::actingAs(User::create([
            'name' => 'Adoptante',
            'email' => 'adoptante@example.com',
            'password' => 'password',
            'rol' => 'adoptante',
        ]));

        $this->postJson('/api/instalaciones', [
            'zona' => 'perros',
            'capacidadMax' => 4,
        ])->assertForbidden();

        $this->assertDatabaseCount('instalaciones', 0);
    }

    public function test_an_admin_can_access_installations(): void
    {
        Sanctum::actingAs(User::create([
            'name' => 'Admin',
            'email' => 'admin-role@example.com',
            'password' => 'password',
            'rol' => 'admin',
        ]));

        $this->getJson('/api/instalaciones')->assertOk();
    }

    public function test_new_animals_are_pending_without_changing_existing_animals(): void
    {
        $existente = Animal::create([
            'nombre' => 'Anterior', 'especie' => 'perro', 'edad' => 3, 'sexo' => 'macho',
            'fecha_entrada' => '2026-01-01', 'motivo_entrada' => 'Acogida',
        ]);
        $datos = [
            'nombre' => 'Luna', 'especie' => 'perro', 'edad' => 2, 'sexo' => 'hembra',
            'fecha_entrada' => '2026-01-01', 'motivo_entrada' => 'Acogida',
        ];
        $id = $this->postJson('/api/animales', $datos)->assertCreated()->json('data.id');
        $datos['especie'] = 'gato';
        $gatoId = $this->postJson('/api/animales', $datos)->assertCreated()->json('data.id');

        $this->getJson('/api/instalaciones/perros-pendientes')
            ->assertOk()->assertJsonCount(1, 'data')->assertJsonPath('data.0.id', $id);
        $this->getJson('/api/instalaciones/animales-pendientes')
            ->assertOk()->assertJsonCount(2, 'data')
            ->assertJsonPath('data.0.id', $id)->assertJsonPath('data.1.id', $gatoId);
        $this->assertDatabaseHas('animals', ['id' => $existente->id, 'pendiente_ubicacion' => false]);
    }

    public function test_a_cat_can_only_be_assigned_to_a_compatible_zone_and_returned_to_pending(): void
    {
        $id = $this->postJson('/api/animales', [
            'nombre' => 'Mia', 'especie' => 'Gato', 'edad' => 2, 'sexo' => 'hembra',
            'fecha_entrada' => '2026-01-01', 'motivo_entrada' => 'Acogida',
        ])->assertCreated()->json('data.id');
        $perros = Instalacion::create([
            'zona' => 'Perrera', 'especie_admitida' => 'perro', 'capacidadMax' => 2,
        ]);
        $gatos = Instalacion::create([
            'zona' => 'Gatera', 'especie_admitida' => 'gato', 'capacidadMax' => 2,
        ]);

        $this->postJson('/api/instalaciones/'.$perros->id.'/animales', ['animal_id' => $id])->assertUnprocessable();
        $this->postJson('/api/instalaciones/'.$gatos->id.'/animales', ['animal_id' => $id])->assertOk();
        $this->getJson('/api/instalaciones/animales-pendientes')->assertJsonCount(0, 'data');
        $this->deleteJson('/api/instalaciones/'.$gatos->id.'/animales/'.$id)->assertOk();
        $this->getJson('/api/instalaciones/animales-pendientes')->assertJsonPath('data.0.id', $id);
    }

    public function test_dog_species_is_case_insensitive_when_creating_editing_and_assigning(): void
    {
        $animalId = $this->postJson('/api/animales', [
            'nombre' => 'Luna', 'especie' => ' Perro ', 'edad' => 2, 'sexo' => 'hembra',
            'fecha_entrada' => '2026-01-01', 'motivo_entrada' => 'Acogida',
        ])->assertCreated()->json('data.id');
        $this->getJson('/api/instalaciones/perros-pendientes')->assertJsonPath('data.0.id', $animalId);

        $zonaId = $this->postJson('/api/instalaciones', [
            'zona' => 'Perrera', 'especie_admitida' => ' Perro ', 'capacidadMax' => 2,
        ])->assertCreated()->assertJsonPath('data.especie_admitida', 'perro')->json('data.id');
        $this->patchJson('/api/instalaciones/'.$zonaId, ['especie_admitida' => 'PERRO'])
            ->assertOk()->assertJsonPath('data.especie_admitida', 'perro');

        Instalacion::whereKey($zonaId)->update(['especie_admitida' => 'Perro']);
        $this->postJson('/api/instalaciones/'.$zonaId.'/animales', ['animal_id' => $animalId])->assertOk();
        $this->patchJson('/api/instalaciones/'.$zonaId, ['especie_admitida' => 'perro'])->assertOk();
    }

    public function test_assigning_and_removing_a_dog_preserves_the_existing_occupancy(): void
    {
        $id = $this->postJson('/api/animales', [
            'nombre' => 'Luna', 'especie' => 'perro', 'edad' => 2, 'sexo' => 'hembra',
            'fecha_entrada' => '2026-01-01', 'motivo_entrada' => 'Acogida',
        ])->assertCreated()->json('data.id');
        $zona = Instalacion::create([
            'zona' => 'Perrera', 'especie_admitida' => 'perro', 'capacidadMax' => 3, 'animalesAlojados' => 1,
        ]);

        $url = '/api/instalaciones/'.$zona->id.'/animales';
        $this->postJson($url, ['animal_id' => $id])->assertOk();
        $this->postJson($url, ['animal_id' => $id])->assertUnprocessable();
        $this->assertDatabaseHas('instalaciones', ['id' => $zona->id, 'animalesAlojados' => 2]);
        $this->getJson('/api/instalaciones/perros-pendientes')->assertJsonCount(0, 'data');
        $this->getJson('/api/instalaciones')->assertJsonPath('data.0.animales.0.id', $id);
        $this->deleteJson('/api/instalaciones/'.$zona->id)->assertUnprocessable();
        $this->patchJson('/api/instalaciones/'.$zona->id, ['animalesAlojados' => 0])->assertUnprocessable();
        $this->patchJson('/api/instalaciones/'.$zona->id, ['especie_admitida' => 'gato'])->assertUnprocessable();
        $this->patchJson('/api/instalaciones/'.$zona->id, ['activa' => false])->assertUnprocessable();
        $this->putJson('/api/animales/'.$id, ['especie' => 'gato'])->assertUnprocessable();
        $this->deleteJson($url.'/'.$id)->assertOk();
        $this->assertDatabaseHas('instalaciones', ['id' => $zona->id, 'animalesAlojados' => 1]);
        $this->getJson('/api/instalaciones/perros-pendientes')->assertJsonPath('data.0.id', $id);
    }

    public function test_assignment_rejects_incompatible_full_inactive_and_maintenance_zones(): void
    {
        $id = $this->postJson('/api/animales', [
            'nombre' => 'Luna', 'especie' => 'perro', 'edad' => 2, 'sexo' => 'hembra',
            'fecha_entrada' => '2026-01-01', 'motivo_entrada' => 'Acogida',
        ])->assertCreated()->json('data.id');
        foreach ([
            ['especie_admitida' => 'gato'],
            ['especie_admitida' => null],
            ['especie_admitida' => 'perro', 'animalesAlojados' => 1],
            ['especie_admitida' => 'perro', 'activa' => false],
            ['especie_admitida' => 'perro', 'estadoManteniemiento' => 'Revisión'],
        ] as $datos) {
            $zona = Instalacion::create(array_merge(['zona' => 'Prueba', 'capacidadMax' => 1, 'animalesAlojados' => 0], $datos));
            $this->postJson('/api/instalaciones/'.$zona->id.'/animales', ['animal_id' => $id])->assertUnprocessable();
        }
        $this->assertDatabaseHas('animals', ['id' => $id, 'pendiente_ubicacion' => true, 'instalacion_id' => null]);
    }

    public function test_only_an_administrator_can_list_and_assign_pending_dogs(): void
    {
        $zona = Instalacion::create(['zona' => 'Perrera', 'especie_admitida' => 'perro', 'capacidadMax' => 2]);
        Sanctum::actingAs(User::create([
            'name' => 'Adoptante', 'email' => 'usuario-pendiente@example.com', 'password' => 'password', 'rol' => 'adoptante',
        ]));
        $id = $this->postJson('/api/animales', [
            'nombre' => 'Luna', 'especie' => 'perro', 'edad' => 2, 'sexo' => 'hembra',
            'fecha_entrada' => '2026-01-01', 'motivo_entrada' => 'Acogida',
        ])->assertCreated()->json('data.id');
        $this->getJson('/api/instalaciones/perros-pendientes')->assertForbidden();
        $this->getJson('/api/instalaciones/animales-pendientes')->assertForbidden();
        $this->postJson('/api/instalaciones/'.$zona->id.'/animales', ['animal_id' => $id])->assertForbidden();
    }

    public function test_an_administrator_can_delete_an_installation(): void
    {
        $instalacion = Instalacion::create([
            'zona' => 'perros',
            'capacidadMax' => 4,
        ]);

        $this->deleteJson('/api/instalaciones/'.$instalacion->id)
            ->assertOk()
            ->assertJsonPath('message', 'Instalación eliminada con éxito.');

        $this->assertDatabaseMissing('instalaciones', [
            'id' => $instalacion->id,
        ]);
    }

    public function test_a_non_administrator_cannot_delete_an_installation(): void
    {
        $instalacion = Instalacion::create([
            'zona' => 'perros',
            'capacidadMax' => 4,
        ]);

        Sanctum::actingAs(User::create([
            'name' => 'Adoptante',
            'email' => 'adoptante-delete@example.com',
            'password' => 'password',
            'rol' => 'adoptante',
        ]));

        $this->deleteJson('/api/instalaciones/'.$instalacion->id)
            ->assertForbidden();

        $this->assertDatabaseHas('instalaciones', [
            'id' => $instalacion->id,
        ]);
    }

    public function test_it_rejects_animals_over_capacity(): void
    {
        $this->postJson('/api/instalaciones', [
            'zona' => 'perros',
            'capacidadMax' => 2,
            'animalesAlojados' => 3,
        ])->assertUnprocessable()
            ->assertJsonValidationErrors('animalesAlojados');
    }

    public function test_it_requires_zone_when_creating_an_installation(): void
    {
        $this->postJson('/api/instalaciones', [
            'capacidadMax' => 4,
        ])->assertUnprocessable()
            ->assertJsonValidationErrors('zona');
    }

    public function test_it_updates_installation_fields(): void
    {
        $instalacion = Instalacion::create([
            'zona' => 'perros',
            'capacidadMax' => 4,
            'animalesAlojados' => 2,
        ]);

        $this->patchJson('/api/instalaciones/'.$instalacion->id, [
            'zona' => 'enfermeria',
            'capacidadMax' => 5,
            'animalesAlojados' => 3,
            'estadoLimpieza' => 'limpia',
            'estadoManteniemiento' => 'optimo',
            'observaciones' => 'Actualización de prueba',
            'fechaUltimaLimpieza' => '2026-11-16',
            'fechaProximaLimpieza' => '2026-11-23',
        ])->assertOk()
            ->assertJsonPath('data.zona', 'enfermeria')
            ->assertJsonPath('data.capacidadMax', 5)
            ->assertJsonPath('data.animalesAlojados', 3)
            ->assertJsonPath('data.estadoLimpieza', 'limpia')
            ->assertJsonPath('data.estadoManteniemiento', 'optimo')
            ->assertJsonPath('data.observaciones', 'Actualización de prueba');

        $this->assertDatabaseHas('instalaciones', [
            'id' => $instalacion->id,
            'fechaUltimaLimpieza' => '2026-11-16',
            'fechaProximaLimpieza' => '2026-11-23',
        ]);
    }

    public function test_it_can_activate_and_deactivate_an_installation_when_editing_it(): void
    {
        $instalacion = Instalacion::create([
            'zona' => 'perros',
            'capacidadMax' => 4,
        ]);

        $this->patchJson('/api/instalaciones/'.$instalacion->id, [
            'activa' => false,
        ])->assertOk()
            ->assertJsonPath('data.activa', false);

        $this->getJson('/api/instalaciones')
            ->assertOk()
            ->assertJsonPath('data.0.activa', false);

        $this->patchJson('/api/instalaciones/'.$instalacion->id, [
            'activa' => true,
        ])->assertOk()
            ->assertJsonPath('data.activa', true);
    }

    public function test_it_rejects_an_update_that_sets_capacity_below_current_occupancy(): void
    {
        $instalacion = Instalacion::create([
            'zona' => 'perros',
            'capacidadMax' => 4,
            'animalesAlojados' => 3,
        ]);

        $this->patchJson('/api/instalaciones/'.$instalacion->id, [
            'capacidadMax' => 2,
        ])->assertUnprocessable()
            ->assertJsonValidationErrors('animalesAlojados');

        $this->assertSame(4, $instalacion->fresh()->capacidadMax);
    }

    public function test_it_returns_installation_capacity_and_available_spaces(): void
    {
        $installation = Instalacion::create([
            'zona' => 'Perro',
            'capacidadMax' => 4,
            'animalesAlojados' => 2,
        ]);

        $this->postJson('/api/instalaciones/consultar-capacidad', [
            'id' => $installation->id,
        ])->assertOk()
            ->assertJsonPath('animalesAlojados', 2)
            ->assertJsonPath('capacidadMax', 4)
            ->assertJsonPath('espaciosDisponibles', 2);

        $this->assertSame(2, $installation->fresh()->animalesAlojados);
    }

    public function test_it_requires_an_existing_installation_to_consult_capacity(): void
    {
        $this->postJson('/api/instalaciones/consultar-capacidad', [
            'id' => 999,
        ])->assertUnprocessable()
            ->assertJsonValidationErrors('id');
    }

    public function test_it_rejects_an_animal_in_an_incompatible_zone(): void
    {
        $installation = Instalacion::create([
            'zona' => 'Gato',
            'capacidadMax' => 4,
        ]);

        $this->postJson('/api/instalaciones/comprobar-compatibilidad', [
            'id' => $installation->id,
            'zona' => 'Perro',
        ])->assertUnprocessable()
            ->assertJsonValidationErrors('zona');

        $this->assertSame(0, $installation->fresh()->animalesAlojados);
    }

    public function test_it_does_not_allow_animals_in_a_deactivated_installation(): void
    {
        $installation = Instalacion::create([
            'zona' => 'Perro',
            'capacidadMax' => 4,
            'activa' => false,
        ]);

        $this->postJson('/api/instalaciones/comprobar-compatibilidad', [
            'id' => $installation->id,
            'zona' => 'Perro',
        ])->assertUnprocessable()
            ->assertJsonPath('message', 'La instalación está desactivada y no se pueden alojar animales.')
            ->assertJsonValidationErrors('id');

        $this->assertSame(0, $installation->fresh()->animalesAlojados);
    }

    public function test_it_accepts_an_animal_in_its_matching_zone(): void
    {
        $installation = Instalacion::create([
            'zona' => 'Perro',
            'capacidadMax' => 4,
        ]);

        $this->postJson('/api/instalaciones/comprobar-compatibilidad', [
            'id' => $installation->id,
            'zona' => 'Perro',
        ])->assertOk()
            ->assertJson([
                'message' => 'El animal se ha alojado correctamente.',
                'data' => [
                    'animalesAlojados' => 1,
                ],
            ]);
    }

    public function test_it_rejects_an_animal_when_the_installation_is_under_maintenance_review(): void
    {
        $installation = Instalacion::create([
            'zona' => 'Perro',
            'capacidadMax' => 4,
            'estadoManteniemiento' => 'revision',
        ]);

        $this->postJson('/api/instalaciones/comprobar-compatibilidad', [
            'id' => $installation->id,
            'zona' => 'Perro',
        ])->assertUnprocessable()
            ->assertJsonPath('message', 'La instalación está en revisión y no se pueden alojar animales.')
            ->assertJsonValidationErrors('estadoManteniemiento');

        $this->assertSame(0, $installation->fresh()->animalesAlojados);
    }

    public function test_it_rejects_an_animal_when_the_installation_is_full(): void
    {
        $installation = Instalacion::create([
            'zona' => 'Perro',
            'capacidadMax' => 1,
            'animalesAlojados' => 1,
        ]);

        $this->postJson('/api/instalaciones/comprobar-compatibilidad', [
            'id' => $installation->id,
            'zona' => 'Perro',
        ])->assertUnprocessable()
            ->assertJsonPath('message', 'La zona está llena: hay 1 de 1 animales.')
            ->assertJsonPath('animalesAlojados', 1)
            ->assertJsonPath('capacidadMax', 1);

        $this->assertSame(1, $installation->fresh()->animalesAlojados);
    }

    public function test_it_compares_zones_without_case_or_accent_sensitivity(): void
    {
        $installation = Instalacion::create([
            'zona' => 'Conejo',
            'capacidadMax' => 4,
        ]);

        $this->postJson('/api/instalaciones/comprobar-compatibilidad', [
            'id' => $installation->id,
            'zona' => '  CONÉJO ',
        ])->assertOk();

        $this->assertSame(1, $installation->fresh()->animalesAlojados);
    }

    public function test_it_lists_created_installations(): void
    {
        $this->postJson('/api/instalaciones', [
            'zona' => 'gatos',
            'capacidadMax' => 4,
        ])->assertCreated();

        $this->getJson('/api/instalaciones')
            ->assertOk()
            ->assertJsonPath('data.0.capacidadMax', 4);
    }

    public function test_it_deactivates_without_deleting_and_keeps_the_installation_in_the_admin_list(): void
    {
        $deactivated = Instalacion::create([
            'zona' => 'gatos',
            'capacidadMax' => 4,
        ]);
        $active = Instalacion::create([
            'zona' => 'perros',
            'capacidadMax' => 6,
        ]);

        $this->postJson('/api/instalaciones/desactivar', [
            'id' => $deactivated->id,
        ])->assertOk()
            ->assertJsonPath('message', 'Instalación desactivada con éxito.');

        $this->assertDatabaseHas('instalaciones', [
            'id' => $deactivated->id,
            'activa' => false,
        ]);

        $this->getJson('/api/instalaciones')
            ->assertOk()
            ->assertJsonCount(2, 'data')
            ->assertJsonPath('data.0.activa', false)
            ->assertJsonPath('data.1.id', $active->id);
    }
}
