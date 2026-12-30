<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ContainerYard extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'code', 'description', 'is_active'];

    protected function casts(): array
    {
        return ['is_active' => 'boolean'];
    }

    public function bookingSlots(): HasMany { return $this->hasMany(ContainerYardBookingSlot::class); }
    public function operatingHours(): HasMany { return $this->hasMany(ContainerYardOperatingHour::class); }
}
