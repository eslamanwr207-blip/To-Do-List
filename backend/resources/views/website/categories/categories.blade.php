@extends('website.layout.app')


@push('styles')
    <link href="{{asset('css/categories.css')}}" rel="stylesheet" >

@endpush

@section('content')
    @include('website.layout.navbar')
    <br/>


    <div class="container">

        <div class="header-with-button">
            <h1 class="page-title">أقسام المهام</h1>
            <a href="add_category" class="add-category-button">
                إضافة قسم +
            </a>
        </div>

        <div class="categories">
            @foreach($categories as $category)
                <div class="category-card">
                    <a href="/posts/{{$category->id}}" class="category-title">{{$category->title}}</a>
                    <form action="{{ route('delete_category', $category->id) }}" method="post">
                        @csrf
                        @method('DELETE')
                        <button type="submit" class="btn">حذف</button>
                    </form>


                </div>
            @endforeach








        </div>
    </div>

@endsection

