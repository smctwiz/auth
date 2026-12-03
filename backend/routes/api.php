<?php

use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
         return response()->json([
            'user' => $request->user(),
        ]);
    });

    Route::get('/dashboard', function () {
        return "Dashboard";
    });
    Route::post('/logout', [AuthController::class, 'logout']);
});