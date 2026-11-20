<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('animals', function (Blueprint $table) {
            $table->date('fecha_proxima_revision_veterinaria')->nullable()->after('pendiente_ubicacion');
            $table->date('fecha_ultima_revision_veterinaria')->nullable()->after('fecha_proxima_revision_veterinaria');
        });
    }

    public function down(): void
    {
        Schema::table('animals', function (Blueprint $table) {
            $table->dropColumn(['fecha_proxima_revision_veterinaria', 'fecha_ultima_revision_veterinaria']);
        });
    }
};
