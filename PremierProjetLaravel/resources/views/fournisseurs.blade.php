@extends('layouts.app')
@section('title', 'Fournisseurs')
@section('content')
<h1>Liste des fournisseurs</h1>
<table>
    <thead><tr><th>ID</th><th>Nom</th><th>Ville</th><th>Nombre d’articles</th></tr></thead>
    <tbody>
        @foreach ($fournisseurs as $fournisseur)
            <tr>
                <td>{{ $fournisseur->id }}</td>
                <td>{{ $fournisseur->nom }}</td>
                <td>{{ $fournisseur->ville }}</td>
                <td>{{ $fournisseur->articles_count }}</td>
            </tr>
        @endforeach
    </tbody>
</table>
@endsection
