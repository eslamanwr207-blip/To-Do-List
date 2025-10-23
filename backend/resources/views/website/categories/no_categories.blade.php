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
            <h1>لا توجد اقسام</h1>


        </div>
    </div>

@endsection

