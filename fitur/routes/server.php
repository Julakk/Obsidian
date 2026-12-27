<?php

use Obsidian\Fitur\Http\Controllers\PlayersController;
use Illuminate\Support\Facades\Route;

// GET /api/client/servers/{server}/extensions/obsidian-fitur
// Tanpa izin khusus: datanya sama dengan yang terlihat di daftar server SA-MP.
Route::get('/', PlayersController::class)->name('players');
