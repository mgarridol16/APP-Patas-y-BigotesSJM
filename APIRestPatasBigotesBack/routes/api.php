<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\controllerUser;
use App\Http\Controllers\API\AuthController;
<<<<<<< HEAD
use App\Http\Controllers\API\AnimalController;
=======
use App\Http\Controllers\CloudinaryController;
>>>>>>> develop


Route::post('registerUser', [AuthController::class, 'register']);
Route::post('loginUser', [AuthController::class, 'login']);
Route::get('/animales', [AnimalController::class, 'index']);


Route::middleware(['auth:sanctum', 'adoptante'])->group(function () {
    Route::post('logout', [AuthController::class, 'logout']);
    Route::patch('editUser/{id}', [controllerUser::class, 'editUser']);
    Route::get('obtenerUser/{id}', [controllerUser::class, 'obtenerUser']);
    Route::post('/resetPassword/{idUser}', [AuthController::class, 'resetPassword'])->whereNumber('idUser');
});

<<<<<<< HEAD
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/animales', [AnimalController::class, 'store']);
});
=======
Route::post('subirImagen', [CloudinaryController::class, 'subirImagenCloud']);

>>>>>>> develop
