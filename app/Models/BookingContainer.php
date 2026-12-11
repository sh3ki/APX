<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BookingContainer extends Model
{
    protected $fillable = ['booking_id', 'container_number', 'size', 'type'];

    public function booking(): BelongsTo
    {
        return $this->belongsTo(Booking::class);
    }
}
