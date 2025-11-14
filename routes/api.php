<?php

use App\Http\Controllers\DestinationController;
use App\Http\Controllers\OriginController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ConfigurationController;

Route::middleware('api_with_session')->group(function () {
    Route::get('/origins', [OriginController::class, 'index']);
    Route::get('/destinations', [DestinationController::class, 'index']);

    Route::get('/configurations', [ConfigurationController::class, 'index']);
    Route::post('/configurations', [ConfigurationController::class, 'store']);   // create
    Route::put('/configurations/{configuration}', [ConfigurationController::class, 'update']); // optional
    Route::delete('/configurations/{configuration}', [ConfigurationController::class, 'destroy']);
});