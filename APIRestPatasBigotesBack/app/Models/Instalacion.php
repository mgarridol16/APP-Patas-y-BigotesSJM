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
        'capacidadMax',
        'animalesAlojados',
        'estadoLimpieza',
        'estadoManteniemiento',
        'observaciones',
        'fechaUltimaLimpieza',
        'fechaProximaLimpieza',
    ];

    protected $casts = [
        'capacidadMax' => 'integer',
        'animalesAlojados' => 'integer',
        'fechaUltimaLimpieza' => 'date:Y-m-d',
        'fechaProximaLimpieza' => 'date:Y-m-d',
    ];
}
