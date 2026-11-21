<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Animal extends Model
{
    protected $table = 'animals';

    protected $fillable = [
        'nombre',
        'especie',
        'raza',
        'edad',
        'sexo',
        'tamano',
        'peso',
        'fecha_entrada',
        'estado_actual', 
        'personalidad',
        'motivo_entrada',
        'fotografia',
        'caracter',
        'nivel_energia',
        'compatible_ninos',
        'compatible_otros_animales',
        'requiere_jardin',
    ];

    public function veterinarios()
    {
        return $this->belongsToMany(
            Trabajador::class,
            'animal_trabajador',
            'idAnimal',
            'idTrabajador'
        );
    }
}
