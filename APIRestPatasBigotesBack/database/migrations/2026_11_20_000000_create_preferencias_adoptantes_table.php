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
        Schema::create('preferencias_adoptantes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained('users')->cascadeOnDelete();
            $table->string('especie')->nullable();
            $table->string('tamano')->nullable();
            $table->string('tipo_vivienda')->nullable();
            $table->string('tamano_vivienda')->nullable();
            $table->boolean('jardin')->default(false);
            $table->string('tiempo_disponible')->nullable();
            $table->string('nivel_actividad')->nullable();
            $table->boolean('ninos')->default(false);
            $table->boolean('otros_animales')->default(false);
            $table->string('experiencia')->nullable();
            $table->boolean('necesidades_especiales')->default(false);
            $table->string('caracter')->nullable();
            $table->text('restricciones_convivencia')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('preferencias_adoptantes');
    }
};
