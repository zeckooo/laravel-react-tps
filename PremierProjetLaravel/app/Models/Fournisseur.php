<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Fournisseur extends Model
{
    protected $table = 'fournisseurs';
    protected $fillable = ['nom', 'ville'];

    public function articles()
    {
        return $this->hasMany(Article::class, 'fournisseur_id');
    }
}
