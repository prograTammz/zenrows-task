<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class GuestSession extends Model
{
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = []; // leave empty or add other fields later

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (! $model->id) {
                $model->id = (string) Str::uuid();
            }
        });
    }

    public function configurations(): HasMany
    {
        return $this->hasMany(Configuration::class);
    }
}
