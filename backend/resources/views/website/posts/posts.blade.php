@extends('website.layout.app')

@push('styles')
    <link href="{{asset('css/posts.css')}}" rel="stylesheet" >
@endpush


@section('content')
    @include('website.layout.navbar')


    <div class="container">
        <div class="header-with-button">
            <h1 class="page-title">المنشورات</h1>
            <a href="/add_post" class="add-post-button">
                إضافة منشور +
            </a>
        </div>

        <div class="posts-grid">
            @foreach($posts as $post)
                <div class="post-card">
                    <a href="/post_details/{{$post->id}}"  class="post-title">
                        {{$post->title}}
                    </a>
                </div>
            @endforeach











        </div>
    </div>

@endsection
