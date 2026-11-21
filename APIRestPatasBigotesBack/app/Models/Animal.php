<?php

namespace App\Models;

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
        'instalacion_id',
        'pendiente_ubicacion',
        'fecha_proxima_revision_veterinaria',
        'fecha_ultima_revision_veterinaria',
        'caracter',
        'nivel_energia',
        'compatible_ninos',
        'compatible_otros_animales',
        'requiere_jardin',
    ];

    protected $casts = [
        'pendiente_ubicacion' => 'boolean',
        'fecha_proxima_revision_veterinaria' => 'date:Y-m-d',
        'fecha_ultima_revision_veterinaria' => 'date:Y-m-d',
    ];

    public function instalacion()
    {
        return $this->belongsTo(Instalacion::class, 'instalacion_id');
    }

    public function veterinarios()
    {
        return $this->belongsToMany(
            Trabajador::class,
            'animal_trabajador',
            'idAnimal',
            'idTrabajador'
        );
    }

    public function tareasVeterinarias()
    {
        return $this->hasMany(Tarea::class, 'animal_id');
    }
}
