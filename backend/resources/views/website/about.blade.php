@extends('website.layout.app')

@push('styles')
    <link href="{{asset('css/about.css')}}" rel="stylesheet" >
@endpush

@section('content')
    @include('website.layout.navbar')

    <div class="about-container">
        <section class="about-header">
            <h1>عن نظام إدارة المهام</h1>
            <p>نظام يساعدك على تتبع المهام وتنظيم أولوياتك اليومية أو المهنية بكل سهولة.</p>
        </section>

        <section class="about-content">
            <h2>مميزات النظام</h2>
            <ul>
                <li>إضافة وتصنيف المهام بحسب الأقسام</li>
                <li>متابعة حالة المهام (مفتوحة، قيد الإنجاز، مكتملة)</li>
                <li>تحديد أولويات وتواريخ استحقاق</li>
                <li>واجهة بسيطة وسهلة الاستخدام</li>
            </ul>

            <h2>هدفنا</h2>
            <p>
                نهدف إلى تقديم تجربة منظمة لإدارة المهام للأفراد والفرق، مما يسهم في تحسين الإنتاجية وتوفير الوقت.
            </p>

            <h2>الفريق المطور</h2>
            <p>
                تم تطوير هذا النظام كمشروع مفتوح المصدر بهدف التعلم والمساهمة في تحسين طرق إدارة الوقت.
                نرحب بجميع الاقتراحات والملاحظات.
            </p>
        </section>


    </div>

@endsection


