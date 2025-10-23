@extends('website.layout.app')

@push('styles')
    <link href="{{asset('css/home.css')}}" rel="stylesheet" >

@endpush

@section('content')
    @include('website.layout.navbar')



    <div class="home-container">


        <main class="home-content">
            <section class="intro">
                <h2>مرحبًا بك في نظام إدارة المهام</h2>
                <p>
                    يمكنك من خلال هذا الموقع تدون مهامك، إدارة التفاصيل، وتنظيم العمل بسهولة واحترافية.
                </p>
                <a href="/all_posts" class="btn-primary">عرض المهام</a>
            </section>

            <section class="categories-section">
                <h3>اقسام المهام</h3>
                <div class="categories-list">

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
            </section>
        </main>


    </div>


@endsection

