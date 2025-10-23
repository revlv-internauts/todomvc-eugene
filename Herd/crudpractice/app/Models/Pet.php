<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Pet extends Model
{
    protected $fillable = [
        'first_name',
        'last_name',
        'gender',
        'breed',
        'birthdate',
        'photo',
    ];

    /**
     * Append computed attributes to the model's array / JSON form.
     */
    protected $appends = ['photo_url'];

    /**
     * Get a publicly-accessible URL for the stored photo.
     */
    public function getPhotoUrlAttribute(): ?string
    {
        if (! $this->photo) {
            return null;
        }

        return Storage::url($this->photo);
    }
}
