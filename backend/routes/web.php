<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/



Route::get('/', [\App\Http\Controllers\Website\HomeController::class, 'index'])->name('menu');
Route::get('categories', [\App\Http\Controllers\Website\CategoryController::class, 'index'])->name('categories');
Route::get('all_posts', [\App\Http\Controllers\Website\PostController::class, 'index'])->name('all_posts');
Route::get('about', [\App\Http\Controllers\InsideController::class, 'about'])->name('about');


Route::middleware('auth:web')->group(function () {

    Route::get('posts/{id}', [\App\Http\Controllers\Website\CategoryController::class, 'postsByCategory'])->name('posts');
    Route::get('add_category', [\App\Http\Controllers\Website\CategoryController::class, 'create'])->name('add_category');
    Route::post('add_category', [\App\Http\Controllers\Website\CategoryController::class, 'store'])->name('add_category');
    Route::delete('/delete_category/{id}', [\App\Http\Controllers\Website\CategoryController::class, 'delete'])->name('delete_category');

    Route::get('add_post', [\App\Http\Controllers\Website\PostController::class, 'create'])->name('add_posts');
    Route::post('add_post', [\App\Http\Controllers\Website\PostController::class, 'store'])->name('add_posts');
    Route::get('post_details/{id}', [\App\Http\Controllers\Website\PostController::class, 'show'])->name('post_details');
    Route::get('edit_post/{id}', [\App\Http\Controllers\Website\PostController::class, 'edit'])->name('edit_post');
    Route::post('edit_post/{id}', [\App\Http\Controllers\Website\PostController::class, 'update'])->name('edit_post');
    Route::post('delete_post/{id}', [\App\Http\Controllers\Website\PostController::class, 'delete'])->name('delete_post');



});


\Illuminate\Support\Facades\Auth::routes();
