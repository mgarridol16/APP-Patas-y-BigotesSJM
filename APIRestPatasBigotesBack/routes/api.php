<?php

use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\InstalacionController;
use Illuminate\Support\Facades\Route;

Route::post('registerUser', [AuthController::class, 'register']);
Route::post('loginUser', [AuthController::class, 'login']);

Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('logout', [AuthController::class, 'logout']);

    // Las funciones de instalaciones sólo se ofrecen a administradores.
    Route::middleware('administrador')->group(function () {
        Route::post('instalaciones', [InstalacionController::class, 'registrarInstalacion']);
        Route::get('instalaciones', [InstalacionController::class, 'planoInstalaciones']);
        Route::post('instalaciones/consultar-capacidad', [InstalacionController::class, 'consultarCapacidad']);
        Route::post('instalaciones/comprobar-compatibilidad', [InstalacionController::class, 'comprobarCompatibilidad']);
    });
});
