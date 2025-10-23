@extends('website.layout.app')



@section('content')

    @include('website.layout.navbar')
    </br/>

    <div class="container mt-4">
        <div class="row justify-content-center">
            <div class="col-md-8">
                <div class="card">
                    <div class="card-body">
                        <h3 class="card-title mb-4">إضافة منشور جديد</h3>



                        <form action="add_post" method="post" >
                            @csrf
                            <div class="mb-3">
                                <label>عنوان المنشور</label>
                                <input
                                    type="text"
                                    class="form-control"
                                    name="title"

                                    required
                                />
                            </div>
                            <div class="mb-3">
                                <label>الوصف</label>
                                <textarea
                                    name="description"
                                    class="form-control"

                                    required
                                ></textarea>
                            </div>
                            <div class="mb-3">
                                <label>الحالة</label>
                                <select
                                    name="status"
                                    class="form-control"

                                >
                                    <option value="قيد التنفيذ">قيد التنفيذ</option>
                                    <option value="مكتمل">مكتمل</option>
                                </select>
                            </div>

                            <div class="mb-3">
                                <label>الأولوية</label>
                                <select
                                    name="priority"
                                    class="form-control"

                                >
                                    <option value="منخفضة">منخفضة</option>
                                    <option value="متوسطة">متوسطة</option>
                                    <option value="عالية">عالية</option>
                                </select>
                            </div>
                            <div class="mb-3">
                                <label>تاريخ الاستحقاق</label>
                                <input
                                    name="due_date"
                                    type="date"
                                    class="form-control"

                                />
                            </div>
                            <div class="mb-3">
                                <label>القسم</label>
                                <select
                                    name="category_id"
                                    class="form-select"

                                >
                                    <option value="">--حدد القسم--</option>
                                    @foreach($categories as $category)
                                        <option value="{{$category->id}}">
                                            {{$category->title}}
                                        </option>
                                    @endforeach

                                </select>
                            </div>
                            <button type="submit" class="btn btn-primary">إضافة</button>
                        </form>



                    </div>
                </div>
            </div>
        </div>
    </div>

    <br/>

@endsection
