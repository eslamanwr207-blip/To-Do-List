@extends('website.layout.app')

@push('styles')
    <link href="{{asset('css/posts.css')}}" rel="stylesheet" >
@endpush


@section('content')
    @include('website.layout.navbar')


    <div class="container">
        <div class="header-with-button">
            <h1 class="page-title">المهام</h1>
            <a href="/add_post" class="add-post-button">
                إضافة مهمه +
            </a>
        </div>

        <div class="posts-grid">
            <h1>لايوجد مهام</h1>


        </div>
    </div>

@endsection
