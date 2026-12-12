<?php

namespace App\Http\Controllers;

use App\Models\Fournisseur;
use App\Models\Article;
use App\Models\Client;
use App\Models\Commande;

class PageController extends Controller
{
    public function accueil()
    {
        return view('accueil');
    }

    public function services()
    {
        $services = ['Création de sites web', 'Applications Laravel', 'Maintenance informatique'];
        return view('services', compact('services'));
    }

    public function contact()
    {
        return view('contact');
    }

    public function fournisseurs()
    {
        $fournisseurs = Fournisseur::withCount('articles')->get();
        return view('fournisseurs', compact('fournisseurs'));
    }

    public function articles()
    {
        $articles = Article::with('fournisseur')->get();
        return view('articles', compact('articles'));
    }

    public function clients()
    {
        $clients = Client::withCount('commandes')->get();
        return view('clients', compact('clients'));
    }

    public function commandes()
    {
        $commandes = Commande::with('clientAssocie')->get();
        return view('commandes', compact('commandes'));
    }
}
