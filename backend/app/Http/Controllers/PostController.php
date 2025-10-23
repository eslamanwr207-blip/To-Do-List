<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $posts = Post::all();

        return response()->json([
            'posts' => $posts,
            'status' => 200,
            'message' => 'success',
        ]);
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
public function store(Request $request)
{
    $request->validate([
        'title' => 'required|string',
        'description' => 'required|string',
        'status' => 'required|string',
        'priority' => 'required|string',
        'due_date' => 'nullable|date',
        'user_email' => 'required|email',
        'category_id' => 'nullable|exists:categories,id',
    ]);

    $post = Post::create([
        'title' => $request->title,
        'description' => $request->description,
        'status' => $request->status,
        'priority' => $request->priority,
        'due_date' => $request->due_date,
        'user_email' => $request->user_email,
        'category_id' => $request->category_id,
    ]);

    return response()->json([
        'message' => 'تم إنشاء المنشور بنجاح',
        'post' => $post
    ]);
}



    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Post  $post
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        $post = Post::where('id', $id)->first();

        return response()->json([
            'post' => $post,
            'status' => 200,
            'message' => 'success',
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\Post  $post
     * @return \Illuminate\Http\Response
     */
    public function edit(Post $post)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Post  $post
     * @return \Illuminate\Http\Response
     */
    public function update($id,Request $request)
    {
        $post = Post::where('id', $id)->update($request->all());

        return response()->json([
            'post' => $post,
            'status' => 200,
            'message' => 'update success',
        ]);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Post  $post
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $post = Post::find($id);

        if (!$post) {
            return response()->json([
                'status' => 404,
                'message' => 'Post not found',
            ]);
        }

        $post->delete();

        return response()->json([
            'status' => 200,
            'message' => 'Deleted successfully',
        ]);
    }


    public function getAllPosts($email)
    {
        $posts = Post::where('user_email',$email)->get();
        return response()->json([
            'posts' => $posts,
            'status' => 200,
            'message' => 'success',
        ]);
    }
}
