<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class InstalacionApiTest extends TestCase
{
    use RefreshDatabase;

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
