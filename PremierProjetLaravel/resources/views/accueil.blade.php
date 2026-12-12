@extends('layouts.app')
@section('title', 'Accueil')
@section('content')
<h1>Bienvenue sur notre site</h1>
<p>Ce site est réalisé avec Laravel et le moteur de templates Blade.</p>
<a class="btn" href="{{ route('services') }}">Découvrir nos services</a>
@endsection
