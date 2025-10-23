<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Post;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index()
    {
        if (auth()->check()) {
            $categories = Category::where('user_email', auth()->user()->email)->get();
            return view('website.categories.categories', compact('categories'));
        }else{
            return view('website.categories.no_categories');
        }
    }

    public function postsByCategory($id){
        $posts = Post::where('category_id', $id)->where('user_email', auth()->user()->email)->get();
        return view('website.posts.posts', compact('posts'));
    }

    public function create()
    {
        return view('website.categories.add_category');
    }
    public function store(Request $request){
        $category = Category::create([
            'title'=>$request->	title,
            'user_email'=>auth()->user()->email,
        ]);

        return redirect()->route('categories');
    }

    public function delete($id)
    {
        $category = Category::find($id)->delete();

        return redirect()->route('categories');
    }
}
