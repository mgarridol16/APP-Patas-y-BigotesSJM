<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\controllerUser;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\CloudinaryController;
use App\Http\Controllers\API\AnimalController;
use App\Http\Controllers\API\AdminController;
use App\Http\Controllers\API\TrabajadorController;
use App\Http\Controllers\API\TurnoController;
use App\Http\Controllers\API\GestionAnimalController;
use App\Http\Controllers\API\ChatController;
use App\Http\Controllers\API\TareaController;
use App\Http\Controllers\API\HistorialController;
use App\Http\Controllers\API\PreferenciasController;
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
    Route::put('/animales/{id}', [AnimalController::class, 'update']);
    Route::get('tareas', [TareaController::class, 'listarTareas']);
    Route::get('tareas/{id}', [TareaController::class, 'obtenerTarea'])->whereNumber('id');
    Route::patch('tareas/{id}/estado', [TareaController::class, 'updateEstado'])->whereNumber('id');
    // Route::get('/historiales', [HistorialController::class, 'index']);
    // Route::get('/historiales/{id}', [HistorialController::class, 'show'])->whereNumber('id');
});

Route::prefix('admin')->middleware(['auth:sanctum', 'personal'])->group(function () {
    Route::get('obtenerTrabajadores', [TrabajadorController::class, 'obtenerTrabajadores']);
    Route::get('obtenerTurnos', [TurnoController::class, 'obtenerTurnos']);
    Route::get('obtenerAnimales', [GestionAnimalController::class, 'obtenerAnimales']);
    Route::delete('desasociarVeterinariano/{idAnimal}/{idTrabajador}', [GestionAnimalController::class, 'desasociarVeterinariano']);
    Route::put('cambiarEstadoAnimal/{idAnimal}', [GestionAnimalController::class, 'cambiarEstadoAnimal']);
    Route::get('historiales', [HistorialController::class, 'index']);
    Route::post('historiales', [HistorialController::class, 'store']);
});

Route::post('subirImagen', [CloudinaryController::class, 'subirImagenCloud']);

Route::prefix('admin')->middleware(['auth:sanctum', 'admin'])->group(function () {
    Route::get('obtenerUsers', [AdminController::class, 'obtenerUsers']);
    Route::post('crearUser', [AdminController::class, 'crearUser']);
    Route::post('darAlta/{idUser}', [AdminController::class, 'darAlta']);
    Route::patch('editarUser/{idUser}', [AdminController::class, 'editarUser']);
    Route::delete('desactivarUser/{idUser}', [AdminController::class, 'softDel']);
    Route::patch('cambiarRol/{idUser}', [AdminController::class, 'cambiarRol']);
    Route::post('crearTrabajador', [TrabajadorController::class, 'crearTrabajador']);
    Route::patch('editarTrabajador/{idTrabajador}', [TrabajadorController::class, 'editarTrabajador']);
    Route::post('activarTrabajador/{idTrabajador}', [TrabajadorController::class, 'activarTrabajador']);
    Route::delete('desactivarTrabajador/{idTrabajador}', [TrabajadorController::class, 'desactivarTrabajador']);
    Route::post('asignarTurno', [TurnoController::class, 'asignarTurno']);
    Route::patch('editarTurno/{idTurno}', [TurnoController::class, 'editarTurno']);
    Route::delete('eliminarTurno/{idTurno}', [TurnoController::class, 'eliminarTurno']);
    Route::post('asociarVeterinarios/{idAnimal}', [GestionAnimalController::class, 'asociarVeterinarios']);
});

Route::middleware(['auth:sanctum', 'administrador'])->group(function () {
    Route::get('tareas/opciones', [TareaController::class, 'opciones']);
    Route::post('tareas', [TareaController::class, 'crearTarea']);
    Route::post('tareas/generar-revisiones', [TareaController::class, 'generarRevisionesVeterinarias']);
    Route::get('instalaciones/perros-pendientes', [InstalacionController::class, 'perrosPendientes']);
    Route::get('instalaciones/animales-pendientes', [InstalacionController::class, 'animalesPendientes']);
    Route::post('instalaciones/{id}/animales', [InstalacionController::class, 'asignarAnimal'])->whereNumber('id');
    Route::delete('instalaciones/{id}/animales/{animalId}', [InstalacionController::class, 'retirarAnimal'])->whereNumber(['id', 'animalId']);
    Route::delete('instalaciones/{id}', [InstalacionController::class, 'eliminarInstalacion'])->whereNumber('id');
    Route::patch('instalaciones/{id}', [InstalacionController::class, 'editarInstalacion'])->whereNumber('id');
    Route::post('instalaciones/desactivar', [InstalacionController::class, 'desactivarInstalacion']);
    Route::post('instalaciones', [InstalacionController::class, 'registrarInstalacion']);
    Route::get('instalaciones', [InstalacionController::class, 'planoInstalaciones']);
    Route::post('instalaciones/consultar-capacidad', [InstalacionController::class, 'consultarCapacidad']);
    Route::post('instalaciones/comprobar-compatibilidad', [InstalacionController::class, 'comprobarCompatibilidad']);
});

Route::prefix('chat')->middleware('auth:sanctum')->group(function () {
    Route::post('send', [ChatController::class, 'send']);
    Route::get('obtenerMensajes', [ChatController::class, 'obtenerMensajes']);
});

Route::prefix('preferencias')->middleware(['auth:sanctum', 'adoptante'])->group(function () {
    Route::get('obtenerPreferencias', [PreferenciasController::class, 'obtenerPreferencias']);
    Route::post('actualizarPreferencias', [PreferenciasController::class, 'actualizarPreferencias']);
});

Route::prefix('match')->middleware(['auth:sanctum', 'adoptante'])->group(function () {
    Route::get('obtenerMatch', [AnimalController::class, 'obtenerMatch']);
});
