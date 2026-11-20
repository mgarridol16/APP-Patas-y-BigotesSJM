<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Instalacion extends Model
{
    use HasFactory;

    protected $table = 'instalaciones';

    public $timestamps = false;

    protected $fillable = [
        'zona',
        'tipo',
        'especie_admitida',
        'capacidadMax',
        'animalesAlojados',
        'activa',
        'estadoLimpieza',
        'estadoManteniemiento',
        'observaciones',
        'fechaUltimaLimpieza',
        'fechaProximaLimpieza',
    ];

    protected $attributes = [
        'activa' => true,
        'tipo' => 'normal',
    ];

    protected $casts = [
        'capacidadMax' => 'integer',
        'animalesAlojados' => 'integer',
        'activa' => 'boolean',
        'fechaUltimaLimpieza' => 'date:Y-m-d',
        'fechaProximaLimpieza' => 'date:Y-m-d',
    ];

    public function animales()
    {
        return $this->hasMany(Animal::class, 'instalacion_id');
    }
}
