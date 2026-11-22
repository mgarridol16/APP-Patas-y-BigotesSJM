<?php

namespace Tests\Unit;

use App\Models\User;
use PHPUnit\Framework\TestCase;

class UserModelTest extends TestCase
{
    public function test_to_array_oculta_password_y_remember_token()
    {
        $user = new User();
        $user->setRawAttributes([
            'name' => 'Ana López',
            'email' => 'ana@example.com',
            'rol' => 'admin',
            'password' => password_hash('clave-secreta', PASSWORD_BCRYPT),
            'remember_token' => 'token123',
        ]);

        $datos = $user->toArray();

        $this->assertArrayNotHasKey('password', $datos);
        $this->assertArrayNotHasKey('remember_token', $datos);
        $this->assertSame('ana@example.com', $datos['email']);
        $this->assertSame('admin', $datos['rol']);
    }

    public function test_campos_fillable_se_pueden_asignar_con_fill()
    {
        $user = new User();
        $user->fill([
            'name' => 'Ana López',
            'email' => 'ana@example.com',
            'rol' => 'admin',
        ]);

        $this->assertSame('Ana López', $user->name);
        $this->assertSame('ana@example.com', $user->email);
        $this->assertSame('admin', $user->rol);
    }
}
