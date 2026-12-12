@extends('layouts.app')
@section('title', 'Clients')
@section('content')
<h1>Liste des clients</h1>
<table>
    <thead><tr><th>ID</th><th>Nom</th><th>Ville</th><th>E-mail</th><th>Nombre de commandes</th></tr></thead>
    <tbody>
        @foreach ($clients as $client)
            <tr>
                <td>{{ $client->id }}</td>
                <td>{{ $client->nom }}</td>
                <td>{{ $client->ville }}</td>
                <td>{{ $client->email }}</td>
                <td>{{ $client->commandes_count }}</td>
            </tr>
        @endforeach
    </tbody>
</table>
@endsection
