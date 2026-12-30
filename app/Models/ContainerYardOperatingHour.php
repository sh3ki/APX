<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ContainerYardOperatingHour extends Model
{
    use HasFactory;

    protected $fillable = ['container_yard_id', 'day_of_week', 'opens_at', 'closes_at', 'is_closed'];
    protected function casts(): array { return ['is_closed' => 'boolean']; }
    public function yard(): BelongsTo { return $this->belongsTo(ContainerYard::class, 'container_yard_id'); }
}
