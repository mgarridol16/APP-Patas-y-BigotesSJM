<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Al menos un admin (solo se crea si no existe, para poder re-ejecutar el seeder sin duplicados)
        if (! User::where('email', 'admin@patasybigotes.com')->exists()) {
            User::factory()->admin()->create([
                'name' => 'Admin Patas y Bigotes',
                'email' => 'admin@patasybigotes.com',
            ]);
        }

        // Usuarios de prueba (rol adoptante por defecto)
        User::factory(10)->create();
    }
}
