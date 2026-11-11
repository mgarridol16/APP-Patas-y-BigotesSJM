<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class AccesoAdministradorTest extends TestCase
{
    use RefreshDatabase;

    public function test_installation_routes_require_authentication(): void
    {
        $this->postJson('/api/instalaciones')->assertUnauthorized();
        $this->getJson('/api/instalaciones')->assertUnauthorized();
        $this->postJson('/api/instalaciones/consultar-capacidad')->assertUnauthorized();
        $this->postJson('/api/instalaciones/comprobar-compatibilidad')->assertUnauthorized();
    }

    public function test_non_administrator_cannot_access_installations(): void
    {
        Sanctum::actingAs(User::create([
            'name' => 'Adoptante',
            'email' => 'adoptante@example.com',
            'password' => 'password',
            'rol' => 'adoptante',
        ]));

        $this->getJson('/api/instalaciones')->assertForbidden();
    }

    public function test_public_registration_cannot_assign_the_administrator_role(): void
    {
        Mail::shouldReceive('send')->once();

        $this->postJson('/api/registerUser', [
            'name' => 'Nuevo usuario',
            'email' => 'nuevo@example.com',
            'password' => 'password-segura',
            'rol' => 'administrador',
        ])->assertOk();

        $this->assertDatabaseHas('users', [
            'email' => 'nuevo@example.com',
            'rol' => 'adoptante',
        ]);
    }
}
