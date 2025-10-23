<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Post;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $categories = Category::all();


        return response()->json([
            'categories' => $categories,
            'status_code' => 200,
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
        $category = Category::create($request->all());

        return response()->json($category, 201);


    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Category  $category
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        // جلب جميع المنشورات التي تحتوي على category_id مطابق للـ id المرسل
        $posts = Post::where('category_id', $id)->get();

        // التأكد من أن هناك منشورات، وإلا إرسال رسالة خطأ
        if ($posts->isEmpty()) {
            return response()->json(['message' => 'لا توجد منشورات لهذا التصنيف'], 404);
        }

        return response()->json([
            'posts' => $posts,
            'status_code' => 200,
            'message' => 'تم جلب المنشورات بنجاح',
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\Category  $category
     * @return \Illuminate\Http\Response
     */
    public function edit(Category $category)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Category  $category
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Category $category)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Category  $category
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $category = Category::find($id);
        if(!$category){
            return response()->json([
                'status' => 404,
                'message' => 'Post not found',

            ]);
        }
        $category->delete();

        return response()->json([
            'status' => 200,
            'message' => 'Deleted successfully',

        ]);
    }



    public function getCategoriesByUserEmail($email)
    {
        $categories = Category::where('user_email', $email)->get();

        return response()->json([
            'categories' => $categories,
            'status_code' => 200,
            'message' => 'success',
        ]);
    }
}
