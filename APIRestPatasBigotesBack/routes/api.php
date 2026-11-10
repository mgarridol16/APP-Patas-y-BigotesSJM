<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\controllerUser;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\AnimalController;


Route::post('registerUser', [AuthController::class, 'register']);
Route::post('loginUser', [AuthController::class, 'login']);
Route::get('/animales', [AnimalController::class, 'index']);


Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('logout', [AuthController::class, 'logout']);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/animales', [AnimalController::class, 'store']);
});