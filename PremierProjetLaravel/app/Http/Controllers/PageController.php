<?php

namespace App\Http\Controllers;

class PageController extends Controller
{
    public function accueil()
    {
        return view('accueil');
    }

    public function fournisseurs()
    {
        $fournisseurs = [
            ['id' => 1, 'nom' => 'Copag', 'ville' => 'Taroudant'],
            ['id' => 2, 'nom' => 'Central', 'ville' => 'Agadir'],
            ['id' => 3, 'nom' => 'Sidi Ali', 'ville' => 'Agadir'],
        ];
        return view('fournisseurs', ['fournisseurs' => $fournisseurs]);
    }

    public function articles()
    {
        $articles = [
            ['id' => 1, 'designation' => 'Clavier', 'prix' => 120, 'stock' => 25],
            ['id' => 2, 'designation' => 'Souris', 'prix' => 80, 'stock' => 40],
            ['id' => 3, 'designation' => 'Ecran', 'prix' => 1100, 'stock' => 12],
        ];
        return view('articles', ['articles' => $articles]);
    }

    public function clients()
    {
        $clients = [
            ['id' => 1, 'nom' => 'Amrani', 'ville' => 'Rabat', 'email' => 'amrani@example.test'],
            ['id' => 2, 'nom' => 'Benali', 'ville' => 'Fes', 'email' => 'benali@example.test'],
            ['id' => 3, 'nom' => 'Alaoui', 'ville' => 'Safi', 'email' => 'alaoui@example.test'],
        ];
        return view('clients', ['clients' => $clients]);
    }

    public function commandes()
    {
        $commandes = [
            ['numero' => 'CMD001', 'client' => 'Amrani', 'date' => '2026-11-10', 'total' => 200],
            ['numero' => 'CMD002', 'client' => 'Benali', 'date' => '2026-11-12', 'total' => 1100],
            ['numero' => 'CMD003', 'client' => 'Alaoui', 'date' => '2026-11-14', 'total' => 280],
        ];
        return view('commandes', ['commandes' => $commandes]);
    }
}
