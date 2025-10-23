<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Book extends Model
{   
    use SoftDeletes;
    //many to one relationship
    public function author()
    {
        return $this->belongsTo(Author::class, 'authors_id');
    }

    public function category()
    {
        return $this->belongsTo(Category::class,'category_id');
    }

    protected $fillable = 
    [
        "title",
        "description",
        "author_id"
    ];
}
