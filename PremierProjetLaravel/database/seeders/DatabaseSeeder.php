<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\Client;
use App\Models\Commande;
use App\Models\Fournisseur;
use Illuminate\Database\Seeder;

// Données de référence des TP04/TP05 (à lancer sur une base vide : php artisan migrate --seed).
class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $copag = Fournisseur::create(['nom' => 'Copag', 'ville' => 'Taroudant']);
        $central = Fournisseur::create(['nom' => 'Central', 'ville' => 'Agadir']);
        Fournisseur::create(['nom' => 'Sidi Ali', 'ville' => 'Agadir']);

        Article::create(['designation' => 'Clavier', 'prix' => 120, 'stock' => 25, 'fournisseur_id' => $copag->id]);
        Article::create(['designation' => 'Souris', 'prix' => 80, 'stock' => 40, 'fournisseur_id' => $copag->id]);
        Article::create(['designation' => 'Ecran', 'prix' => 1100, 'stock' => 12, 'fournisseur_id' => $central->id]);

        $amrani = Client::create(['nom' => 'Amrani', 'ville' => 'Rabat', 'email' => 'amrani@example.test']);
        $benali = Client::create(['nom' => 'Benali', 'ville' => 'Fes', 'email' => 'benali@example.test']);
        $alaoui = Client::create(['nom' => 'Alaoui', 'ville' => 'Safi', 'email' => 'alaoui@example.test']);

        Commande::create(['numero' => 'CMD001', 'client' => 'Amrani', 'client_id' => $amrani->id, 'date' => '2026-11-10', 'total' => 200]);
        Commande::create(['numero' => 'CMD002', 'client' => 'Benali', 'client_id' => $benali->id, 'date' => '2026-11-12', 'total' => 1100]);
        Commande::create(['numero' => 'CMD003', 'client' => 'Alaoui', 'client_id' => $alaoui->id, 'date' => '2026-11-14', 'total' => 280]);
    }
}
