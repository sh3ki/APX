<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ContainerYardBookingSlot extends Model
{
    use HasFactory;

    protected $fillable = ['container_yard_id', 'booking_date', 'time_slot', 'capacity', 'reserved_count', 'is_available'];
    protected function casts(): array { return ['booking_date' => 'date', 'is_available' => 'boolean']; }
    public function yard(): BelongsTo { return $this->belongsTo(ContainerYard::class, 'container_yard_id'); }
}
