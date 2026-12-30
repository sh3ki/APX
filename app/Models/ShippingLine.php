<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ShippingLine extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'code', 'description', 'is_active', 'container_yard_id'];
    public function containerYard(): BelongsTo { return $this->belongsTo(ContainerYard::class); }
    protected function casts(): array { return ['is_active' => 'boolean']; }
}
