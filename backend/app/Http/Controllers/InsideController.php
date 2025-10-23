<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Post;
use Illuminate\Http\Request;

class InsideController extends Controller
{
    public function menu()
    {
        $categories = Category::where('user_email', auth()->user()->email)->get();
        return view('website.home', compact('categories'));
    }

    public function categories()
    {
        $categories = Category::all();
        return view('website.categories.categories', compact('categories'));
    }

    public function posts($id){
        $posts = Post::where('category_id', $id)->get();
        return view('website.posts.posts', compact('posts'));
    }

    public function add_category()
    {
        return view('website.categories.add_category');
    }

    public function about()
    {
        return view('website.about');
    }


    public function all_posts()
    {
        $posts = Post::all();
        return view('website.posts.posts', compact('posts'));
    }

    public function add_posts(Request $request)
    {
        return $request->all();
        //return view('website.posts.add_post');
    }

    public function post_details($id)
    {
        $post = Post::find($id);
        return view('website.posts.post_details', compact('post'));
    }
}
