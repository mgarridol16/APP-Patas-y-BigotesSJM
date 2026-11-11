<?php

namespace Tests\Feature;

use App\Models\Instalacion;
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
            'capacidadMax',
            'animalesAlojados',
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
}
