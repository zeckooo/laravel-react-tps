@extends('layouts.app')
@section('title', 'Articles')
@section('content')
<h1>Liste des articles</h1>
<table>
    <thead><tr><th>ID</th><th>Désignation</th><th>Prix (DH)</th><th>Stock</th><th>Fournisseur</th></tr></thead>
    <tbody>
        @foreach ($articles as $article)
            <tr>
                <td>{{ $article->id }}</td>
                <td>{{ $article->designation }}</td>
                <td>{{ $article->prix }}</td>
                <td>{{ $article->stock }}</td>
                <td>{{ $article->fournisseur?->nom ?? 'Non associé' }}</td>
            </tr>
        @endforeach
    </tbody>
</table>
@endsection
