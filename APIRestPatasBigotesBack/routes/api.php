<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\controllerUser;
use App\Http\Controllers\API\AuthController;


Route::post('registerUser', [AuthController::class, 'register']);
Route::post('loginUser', [AuthController::class, 'login']);


Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('logout', [AuthController::class, 'logout']);
});

