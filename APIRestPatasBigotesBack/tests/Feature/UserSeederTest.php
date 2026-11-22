<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\UserSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserSeederTest extends TestCase
{
    use RefreshDatabase; 

    public function test_seed_crea_al_menos_un_admin()
    {
        $this->seed(UserSeeder::class);

        $this->assertDatabaseHas('users', [
            'email' => 'admin@patasybigotes.com',
            'rol' => 'admin',
        ]);

        $this->assertGreaterThan(0, User::where('rol', 'admin')->count());
    }

    public function test_seed_crea_usuarios_de_prueba()
    {
        $this->seed(UserSeeder::class);

        $this->assertDatabaseHas('users', ['rol' => 'adoptante']);
        $this->assertGreaterThanOrEqual(11, User::count());
    }

    public function test_seed_puede_ejecutarse_varias_veces_sin_duplicar_al_admin()
    {
        $this->seed(UserSeeder::class);
        $this->seed(UserSeeder::class);

        $this->assertSame(1, User::where('email', 'admin@patasybigotes.com')->count());
    }
}
