<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['personal_id', 'dia_semana', 'horario_inicio', 'horario_fin'])]
class Turno extends Model
{
    protected $table = 'turnos';

    public function personal()
    {
        return $this->belongsTo(Trabajador::class, 'personal_id');
    }
}
