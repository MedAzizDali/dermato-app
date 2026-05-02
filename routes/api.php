<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PatientController;
use App\Http\Controllers\Api\AppointmentController;
use App\Http\Controllers\Api\MedicalRecordController;
use App\Http\Controllers\Api\DashboardController;
use Illuminate\Support\Facades\Route;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Admin & Receptionist can manage patients and appointments
    Route::middleware('role:admin,receptionist,doctor')->group(function () {
        Route::apiResource('patients', PatientController::class);
        Route::apiResource('appointments', AppointmentController::class);
    });

    // Doctors only for medical records
    Route::middleware('role:admin,doctor')->group(function () {
        Route::apiResource('medical-records', MedicalRecordController::class)->only(['index', 'store']);
    });

    Route::get('/dashboard', DashboardController::class);

    // Endpoint to get all doctors
    Route::get('/doctors', function () {
        return \App\Models\User::where('role', 'doctor')->get(['id', 'name']);
    });
});
