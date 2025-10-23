<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index()
    {
        if (auth()->check()) {
            $posts = Post::where('user_email', auth()->user()->email)->get();
            return view('website.posts.posts', compact('posts'));
        }else{
            return view('website.posts.no_posts');
        }
    }

    public function create(){
        $categories = Category::where('user_email', auth()->user()->email)->get();
        return view('website.posts.add_post', compact('categories'));
    }

    public function show($id)
    {
        $post = Post::where('id', $id)->where('user_email', auth()->user()->email)->first();
        return view('website.posts.post_details', compact('post'));
    }

    public function store(Request $request)
    {
        $post = Post::create([
            'title' => $request->title,
            'description' => $request->description,
            'status' => $request->status,
            'priority' => $request->priority,
            'due_date' => $request->due_date,
            'user_email' => auth()->user()->email,
            'category_id' => $request->category_id,
        ]);

        return redirect()->route('all_posts');
    }

    public function edit($id)
    {
        $post = Post::where('id', $id)->where('user_email', auth()->user()->email)->first();
        $categories = Category::where('id', $id)->where('user_email', auth()->user()->email)->get();

        return view('website.posts.edit_post', compact('post', 'categories'));
    }

    public function update(Request $request, $id){
        $post = Post::where('id', $id)->update([
            'title' => $request->title,
            'description' => $request->description,
            'status' => $request->status,
            'priority' => $request->priority,
            'due_date' => $request->due_date,
            'user_email' => auth()->user()->email,
            'category_id' => $request->category_id,
        ]);

        return redirect()->route('all_posts');
    }

    public function delete($id)
    {
        Post::find($id)->delete();
        return redirect()->route('all_posts');
    }
}
