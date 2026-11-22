<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\UserSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class UsuarioApiTest extends TestCase
{
    use RefreshDatabase; 

    public function test_login_admin_seeded_devuelve_token()
    {
        $this->seed(UserSeeder::class);

        Mail::shouldReceive('send')->once();

        $response = $this->postJson('/api/loginUser', [
            'email' => 'admin@patasybigotes.com',
            'password' => 'password',
        ]);

        $response->assertOk()
                 ->assertJsonPath('success', true)
                 ->assertJsonPath('data.rol', 'admin');

        $this->assertNotNull($response->json('data.token'));
    }

    public function test_login_con_contrasena_incorrecta_devuelve_401()
    {
        $admin = User::factory()->admin()->create();

        $this->postJson('/api/loginUser', [
            'email' => $admin->email,
            'password' => 'contrasena-incorrecta',
        ])->assertUnauthorized();
    }

    public function test_admin_puede_obtener_users()
    {
        $admin = User::factory()->admin()->create();
        User::factory(3)->create();

        Sanctum::actingAs($admin);

        $this->getJson('/api/admin/obtenerUsers')
             ->assertOk()
             ->assertJsonCount(4);
    }

    public function test_adoptante_no_puede_obtener_users()
    {
        $adoptante = User::factory()->create();

        Sanctum::actingAs($adoptante);

        $this->getJson('/api/admin/obtenerUsers')->assertForbidden();
    }
}
