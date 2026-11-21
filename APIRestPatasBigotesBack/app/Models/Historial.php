<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Historial extends Model
{
    protected $fillable = [
        'animal_id',
        'trabajador_id',
        'num_vacunas',
        'fecha',
        'tipo',
        'descripcion',
        'diagnostico',
        'tratamiento',
        'observaciones',
    ];

    public function animal(): BelongsTo {
        return $this->belongsTo(Animal::class, 'animal_id');
    }

    public function trabajador(): BelongsTo {
        return $this->belongsTo(Trabajador::class, 'trabajador_id');
    }
}
