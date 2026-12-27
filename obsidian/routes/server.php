<?php

use Obsidian\Fitur\Http\Controllers\PlayersController;
use Obsidian\Fitur\Http\Controllers\TrashController;
use Illuminate\Support\Facades\Route;

// GET /api/client/servers/{server}/extensions/obsidian
// Tanpa izin khusus: datanya sama dengan yang terlihat di daftar server SA-MP.
Route::get('/', PlayersController::class)->name('players');

Route::get('/trash', [TrashController::class, 'index'])->name('trash.index');
Route::post('/trash/restore', [TrashController::class, 'restore'])->name('trash.restore');
Route::post('/trash/delete', [TrashController::class, 'destroy'])->name('trash.delete');
