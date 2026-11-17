<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('animal_trabajador', function (Blueprint $table) {
            $table->id();
            $table->foreignId('idAnimal')->constrained('animals')->cascadeOnDelete();
            $table->foreignId('idTrabajador')->constrained('trabajadores')->cascadeOnDelete();
            $table->date('fecha_asignacion')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('animal_trabajador');
    }
};
