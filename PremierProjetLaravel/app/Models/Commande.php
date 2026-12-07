<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Commande extends Model
{
    protected $table = 'commandes';
    protected $fillable = ['numero', 'client', 'date', 'total', 'client_id'];

    public function clientAssocie()
    {
        return $this->belongsTo(Client::class, 'client_id');
    }
}
