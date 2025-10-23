<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Author extends Model
{

    //one to many relationship
    public function book()
    {
        return $this->hasMany(Book::class, 'authors_id');
    }

    protected $fillable = 
    [
        "name",
        "birthdate",
        "nationality"
    ];
}
