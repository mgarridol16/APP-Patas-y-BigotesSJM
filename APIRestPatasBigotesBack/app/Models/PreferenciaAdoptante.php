<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PreferenciaAdoptante extends Model
{
    protected $table = 'preferencias_adoptantes';

    protected $fillable = [
        'user_id',
        'especie',
        'tamano',
        'tipo_vivienda',
        'tamano_vivienda',
        'jardin',
        'tiempo_disponible',
        'nivel_actividad',
        'ninos',
        'otros_animales',
        'experiencia',
        'necesidades_especiales',
        'caracter',
        'restricciones_convivencia',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
