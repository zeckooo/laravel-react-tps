@extends('layouts.app')
@section('title', 'Commandes')
@section('content')
<h1>Liste des commandes</h1>
<table>
    <thead><tr><th>N° commande</th><th>Client</th><th>Date</th><th>Total (DH)</th></tr></thead>
    <tbody>
        @foreach ($commandes as $commande)
            <tr>
                <td>{{ $commande->numero }}</td>
                <td>{{ $commande->clientAssocie?->nom ?? 'Non associé' }}</td>
                <td>{{ $commande->date }}</td>
                <td>{{ $commande->total }}</td>
            </tr>
        @endforeach
    </tbody>
</table>
@endsection
