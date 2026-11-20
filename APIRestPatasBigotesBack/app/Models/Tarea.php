<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tarea extends Model
{
    protected $table = 'tareas';

    protected $fillable = [
        'tipo_tarea',
        'categoria',
        'prioridad',
        'requiere_dos_trabajadores',
        'animal_id',
        'instalacion_id',
        'trabajador_asignado_id',
        'trabajador_secundario_id',
        'fecha_programada',
        'fecha_hora_inicio',
        'observaciones',
        'fecha_hora_finalizacion_real',
        'estado',
    ];

    protected $casts = [
        'requiere_dos_trabajadores' => 'boolean',
        'fecha_programada' => 'date:Y-m-d',
        'fecha_hora_inicio' => 'datetime',
        'fecha_hora_finalizacion_real' => 'datetime',
    ];

    public function animal()
    {
        return $this->belongsTo(Animal::class, 'animal_id');
    }

    public function instalacion()
    {
        return $this->belongsTo(Instalacion::class, 'instalacion_id');
    }

    public function trabajadorPrincipal()
    {
        return $this->belongsTo(Trabajador::class, 'trabajador_asignado_id');
    }

    public function trabajadorSecundario()
    {
        return $this->belongsTo(Trabajador::class, 'trabajador_secundario_id');
    }
}
