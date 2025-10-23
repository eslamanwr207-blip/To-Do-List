<!-- تأكد من ربط ملف CSS -->
<link rel="stylesheet" href="{{ asset('css/NavBar.css') }}">

<nav class="navbar navbar-expand-lg">
    <div class="container" id="navbar-container">
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#basic-navbar-nav"
                aria-controls="basic-navbar-nav" aria-expanded="false" aria-label="Toggle navigation"
                style="margin-left: 200px;">
            <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse nav-menu" id="basic-navbar-nav">
            <ul class="navbar-nav nav-menu">
                <li class="nav-item">
                    <a class="nav-link" href="{{ url('/') }}">الرئيسية</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="{{ url('/categories') }}">اقسام المهام</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="{{ url('/all_posts') }}">المهام</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="{{ url('/about') }}">عن الموقع</a>
                </li>
                @if(!auth()->check())
                    <li class="nav-item">
                        <a class="nav-link" href="{{ url('/login') }}">تسجيل الدخول</a>
                    </li>
                @endif
                @if(auth()->check())
                    <li class="nav-item">
                        <a class="nav-link" href="{{ route('logout') }}"
                           onclick="event.preventDefault();document.getElementById('logout-form').submit();">

                            تسجيل الخروج</a>

                        <form id="logout-form" action="{{ route('logout') }}" method="POST" >
                            @csrf
                        </form>
                        <!-- فورم تسجيل الخروج -->

                    </li>

                @endif
            </ul>
        </div>
    </div>
</nav>
