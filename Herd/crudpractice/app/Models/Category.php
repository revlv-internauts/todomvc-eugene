<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Inertia\Inertia;

    class Category extends Model
    {
        public function products()
        {
            return $this->hasMany(Product::class);
        }

        public function books()
        {
            return $this->hasMany(Book::class);
        }

        public function employees()
        {
            return $this->hasMany(Employee::class);
        }

    protected $fillable = 
    [
        "name",
        "description"
    ];
}
