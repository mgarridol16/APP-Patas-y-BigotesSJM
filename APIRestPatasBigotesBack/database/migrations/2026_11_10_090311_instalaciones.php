<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * migrations.
     */
    public function up(): void
    {
        Schema::create('instalaciones', function (Blueprint $table) {
            $table->id();
            $table->string('zona');
            $table->integer('animalesAlojados')->default(0);
            $table->integer('capacidadMax')->default(1);
            $table->string('estadoLimpieza')->nullable();
            $table->string('estadoManteniemiento')->nullable();
            $table->text('observaciones')->nullable();
            $table->date('fechaUltimaLimpieza')->nullable();
            $table->date('fechaProximaLimpieza')->nullable();
        });
    }

    /**
     * migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('instalaciones');
    }
};
