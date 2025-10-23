@extends('website.layout.app')


@push('styles')
    <link href="{{asset('css/post_details.css')}}" rel="stylesheet" >
@endpush

@section('content')
    @include('website.layout.navbar')



    <div class="details-container">
        <h1 class="details-title">تفاصيل المهمة</h1>
        <div class="details-card">
            <div class="detail-item">
                <div class="label">العنوان:</div>
                <div class="content">{{$post->title}}</div>
            </div>

            <div class="detail-item">
                <div class="label">الحالة:</div>
                <div class="content">{{$post->status}}</div>
            </div>

            <div class="detail-item">
                <div class="label">الأولوية:</div>
                <div class="content">{{$post->priority}}</div>
            </div>

            <div class="detail-item">
                <div class="label">تاريخ الاستحقاق:</div>
                <div class="content">{{$post->due_date}}</div>
            </div>



            <div class="description-item">
                <div class="label">الوصف:</div>

                <div class="content">{{$post->description}}</div>
            </div>

            <div class="buttons">
                <a href="/edit_post/{{$post->id}}" class="edit-button btn" >تعديل</a>
                <form action="/delete_post/{{$post->id}}" method="post" >
                    @csrf
                    <button href="/delete_post/{{$post->id}}" class="delete-button btn" >حذف</button>
                </form>

            </div>
        </div>
    </div>
@endsection
