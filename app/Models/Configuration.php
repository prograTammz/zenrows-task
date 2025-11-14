<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Configuration extends Model
{
    protected $fillable = ['guest_session_id', 'origin_id', 'destination_id', 'settings'];

    protected $casts = [
        'settings' => 'array',
    ];

    public function guest(): BelongsTo
    {
        return $this->belongsTo(GuestSession::class, 'guest_session_id');
    }

    public function origin(): BelongsTo
    {
        return $this->belongsTo(Origin::class);
    }

    public function destination(): BelongsTo
    {
        return $this->belongsTo(Destination::class);
    }
}
