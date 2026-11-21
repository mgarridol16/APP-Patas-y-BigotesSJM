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
        Schema::create('animals', function (Blueprint $table) {
            $table->id();
            $table->string('nombre');
            $table->string('especie');
            $table->string('raza')->nullable();
            $table->integer('edad');
            $table->string('sexo');
            $table->string('tamano')->nullable();
            $table->decimal('peso', 5, 2)->nullable();
            $table->date('fecha_entrada');
            $table->text('personalidad')->nullable();
            $table->text('motivo_entrada');
            $table->string('estado_actual')->default('disponible');
            $table->string('fotografia')->nullable();
            $table->string('caracter')->nullable();
            $table->string('nivel_energia')->nullable();
            $table->boolean('compatible_ninos')->nullable();
            $table->boolean('compatible_otros_animales')->nullable();
            $table->boolean('requiere_jardin')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('animals');
    }
};
