<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Post;
use Illuminate\Http\Request;

class HomeController extends Controller
{
    public function index(){

        if (auth()->check()) {
            $categories = Category::where('user_email', auth()->user()->email)->get();
            return view('website.home', compact('categories'));
        }else{
            return view('website.vistor');
        }
    }
}
