<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\controllerUser;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\CloudinaryController;
use App\Http\Controllers\API\AnimalController;
use App\Http\Controllers\API\AdminController;
use App\Http\Controllers\InstalacionController;

Route::post('registerUser', [AuthController::class, 'register']);
Route::post('loginUser', [AuthController::class, 'login']);
Route::get('/animales', [AnimalController::class, 'index']);

Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('logout', [AuthController::class, 'logout']);
    Route::patch('editUser/{id}', [controllerUser::class, 'editUser']);
    Route::get('obtenerUser/{id}', [controllerUser::class, 'obtenerUser']);
    Route::post('/resetPassword/{idUser}', [AuthController::class, 'resetPassword'])->whereNumber('idUser');
    Route::post('/animales', [AnimalController::class, 'store']);
});

Route::post('subirImagen', [CloudinaryController::class, 'subirImagenCloud']);

Route::prefix('admin')->middleware(['auth:sanctum', 'admin'])->group(function () {
    Route::get('obtenerUsers', [AdminController::class, 'obtenerUsers']);
    Route::post('crearUser', [AdminController::class, 'crearUser']);
    Route::post('darAlta/{idUser}', [AdminController::class, 'darAlta']);
    Route::patch('editarUser/{idUser}', [AdminController::class, 'editarUser']);
    Route::delete('desactivarUser/{idUser}', [AdminController::class, 'softDel']);
    Route::patch('cambiarRol/{idUser}', [AdminController::class, 'cambiarRol']);
});

Route::middleware(['auth:sanctum', 'administrador'])->group(function () {
    Route::post('instalaciones', [InstalacionController::class, 'registrarInstalacion']);
    Route::get('instalaciones', [InstalacionController::class, 'planoInstalaciones']);
    Route::post('instalaciones/consultar-capacidad', [InstalacionController::class, 'consultarCapacidad']);
    Route::post('instalaciones/comprobar-compatibilidad', [InstalacionController::class, 'comprobarCompatibilidad']);
});
