<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Client;
use App\Models\Commande;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class CommandeController extends Controller
{
    private function valider(Request $request, ?Commande $commande = null): array
    {
        $data = $request->validate([
            'numero' => ['required', 'string', 'max:255', Rule::unique('commandes', 'numero')->ignore($commande)],
            'client_id' => 'required|integer|exists:clients,id',
            'date' => 'required|date',
            'total' => 'required|numeric|min:0',
        ]);

        // L'ancienne colonne texte "client" (TP04) est obligatoire : on la garde synchronisée avec client_id.
        $data['client'] = Client::findOrFail($data['client_id'])->nom;

        return $data;
    }

    public function index()
    {
        return response()->json(Commande::all());
    }

    public function store(Request $request)
    {
        return response()->json(Commande::create($this->valider($request)), 201);
    }

    public function update(Request $request, Commande $commande)
    {
        $commande->update($this->valider($request, $commande));
        return response()->json($commande);
    }

    public function destroy(Commande $commande)
    {
        $commande->delete();
        return response()->noContent();
    }
}
