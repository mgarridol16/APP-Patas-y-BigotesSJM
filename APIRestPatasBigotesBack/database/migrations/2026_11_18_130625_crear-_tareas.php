<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {

        Schema::create('tareas', function (Blueprint $table) {
            $table->id();
            $table->enum('tipo_tarea', ['veterinario', 'limpieza']);
            $table->string('categoria');
            $table->enum('prioridad', ['baja', 'media', 'maxima']);
            $table->boolean('requiere_dos_trabajadores')->default(false);
            $table->foreignId('animal_id')->nullable()->constrained('animals')->nullOnDelete();
            $table->foreignId('instalacion_id')->nullable()->constrained('instalaciones')->nullOnDelete();
            $table->foreignId('trabajador_asignado_id')->nullable()->constrained('trabajadores')->nullOnDelete();
            $table->foreignId('trabajador_secundario_id')->nullable()->constrained('trabajadores')->nullOnDelete();
            $table->date('fecha_programada');
            $table->dateTime('fecha_hora_inicio')->nullable();
            $table->text('observaciones')->nullable();
            $table->dateTime('fecha_hora_finalizacion_real')->nullable();
            $table->enum('estado', ['pendiente', 'en_progreso', 'finalizada'])->default('pendiente');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tareas');
    }
};