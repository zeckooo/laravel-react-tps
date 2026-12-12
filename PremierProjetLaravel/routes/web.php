<?php

use App\Http\Controllers\PageController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PageController::class, 'accueil'])->name('accueil');
Route::get('/services', [PageController::class, 'services'])->name('services');
Route::get('/contact', [PageController::class, 'contact'])->name('contact');
Route::get('/fournisseurs', [PageController::class, 'fournisseurs'])->name('fournisseurs');
Route::get('/articles', [PageController::class, 'articles'])->name('articles');
Route::get('/clients', [PageController::class, 'clients'])->name('clients');
Route::get('/commandes', [PageController::class, 'commandes'])->name('commandes');
