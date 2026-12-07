<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Client;
use Illuminate\Http\Request;

class ClientController extends Controller
{
    private array $regles = [
        'nom' => 'required|string|max:255',
        'ville' => 'required|string|max:255',
        'email' => 'required|email|max:255',
    ];

    public function index()
    {
        return response()->json(Client::all());
    }

    public function store(Request $request)
    {
        $data = $request->validate($this->regles);
        return response()->json(Client::create($data), 201);
    }

    public function update(Request $request, Client $client)
    {
        $data = $request->validate($this->regles);
        $client->update($data);
        return response()->json($client);
    }

    public function destroy(Client $client)
    {
        $client->delete();
        return response()->noContent();
    }
}
