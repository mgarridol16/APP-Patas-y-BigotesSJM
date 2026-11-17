<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['user_id', 'nombre', 'tlf', 'puesto', 'especialidad', 'disponibilidad', 'estado'])]
class Trabajador extends Model
{
    protected $table = 'trabajadores';

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function turnos()
    {
        return $this->hasMany(Turno::class, 'personal_id');
    }

    public function animales()
    {
        return $this->belongsToMany(
            Animal::class,
            'animal_trabajador',
            'idTrabajador',
            'idAnimal'
        );
    }
}
