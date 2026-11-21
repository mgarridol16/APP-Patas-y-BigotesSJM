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
        Schema::create('historials', function (Blueprint $table) {
            $table->id();
            $table->foreignId('animal_id')->constrained('animals');
            $table->foreignId('trabajador_id')->constrained('trabajadores');
            $table->date('fecha')->nullable();
            $table->string('tipo')->nullable();
            $table->text('descripcion')->nullable();
            $table->string('diagnostico')->nullable();
            $table->text('tratamiento')->nullable();
            $table->integer('num_vacunas');
            $table->text('observaciones')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('historials');
    }
};
