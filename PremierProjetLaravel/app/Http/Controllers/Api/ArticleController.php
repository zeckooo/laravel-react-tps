<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Article;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    private array $regles = [
        'designation' => 'required|string|max:255',
        'prix' => 'required|numeric|min:0',
        'stock' => 'required|integer|min:0',
        'fournisseur_id' => 'nullable|integer|exists:fournisseurs,id',
    ];

    public function index()
    {
        return response()->json(Article::all());
    }

    public function store(Request $request)
    {
        $data = $request->validate($this->regles);
        return response()->json(Article::create($data), 201);
    }

    public function update(Request $request, Article $article)
    {
        $data = $request->validate($this->regles);
        $article->update($data);
        return response()->json($article);
    }

    public function destroy(Article $article)
    {
        $article->delete();
        return response()->noContent();
    }
}
