@extends('website.layout.app')




@section('content')

    @include('website.layout.navbar')
    <br/>
    <div class="container">
        <div class="row justify-content-center">
            <div class="col-12 col-sm-12 col-md-8">
                <div class="card mt-4">
                    <div class="card-body">
                        <h3 class="card-title mb-4">إضافة قسم جديد</h3>
                        <form action="add_category" method="post" >
                            @csrf
                            <div class="form-group mb-3">
                                <label>عنوان القسم</label>
                                <input
                                    type="text"
                                    name="title"
                                    id="title"
                                    class="form-control"


                                    required
                                />
                            </div>
                            <div class="form-group mb-3">
                                <button type="submit" class="btn btn-success">إضافة</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>

@endsection
