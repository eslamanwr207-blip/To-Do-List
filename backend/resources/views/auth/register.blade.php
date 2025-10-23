@extends('website.layout.app')


@section('content')


    <div class="auth">
        <h6></h6>
        <h2>إنشاء حساب جديد</h2>

        <form method="POST" action="{{ route('register') }}">
            @csrf


                    <input id="name" type="text" class=" @error('name') is-invalid @enderror" name="name" value="{{ old('name') }}" required autocomplete="name" autofocus
                           placeholder="الاسم الكامل"
                    >

                    @error('name')
                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                    @enderror


                    <input id="email" type="email" class=" @error('email') is-invalid @enderror" name="email" value="{{ old('email') }}" required autocomplete="email"
                           placeholder="البريد الإلكتروني"
                    >

                    @error('email')
                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                    @enderror


                    <input id="password" type="password" class=" @error('password') is-invalid @enderror" name="password" required autocomplete="new-password"
                           placeholder="كلمة المرور"
                    >

                    @error('password')
                    <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                    @enderror



                    <button type="submit" class="">
                        انشاء حساب
                    </button>

            <p>لديك حساب بالفعل؟ <a href="/login">تسجيل الدخول</a></p>
        </form>


    </div>



@endsection

