<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('instalaciones', function (Blueprint $table) {
            $table->string('especie_admitida')->nullable();
        });

        Schema::table('animals', function (Blueprint $table) {
            $table->foreignId('instalacion_id')->nullable()->constrained('instalaciones')->restrictOnDelete();
            $table->boolean('pendiente_ubicacion')->default(false);
        });
    }

    public function down(): void
    {
        Schema::table('animals', function (Blueprint $table) {
            $table->dropConstrainedForeignId('instalacion_id');
            $table->dropColumn('pendiente_ubicacion');
        });

        Schema::table('instalaciones', function (Blueprint $table) {
            $table->dropColumn('especie_admitida');
        });
    }
};
