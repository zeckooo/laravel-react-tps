@extends('layouts.app')
@section('title', 'Nos services')
@section('content')
<h1>Nos services</h1>
<p>Découvrez les activités proposées :</p>
<ul>
    @foreach ($services as $service)
        <li>{{ $service }}</li>
    @endforeach
</ul>
<a class="btn" href="{{ route('contact') }}">Nous contacter</a>
@endsection
