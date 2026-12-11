<?php

namespace App\Models;

use App\Enums\BookingStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Booking extends Model
{
    use HasFactory;

    protected $fillable = ['reference_number', 'submission_key', 'service_id', 'operation_type', 'description', 'special_requirements', 'container_count', 'container_size', 'container_type', 'cargo_type', 'origin_location', 'origin_address', 'destination_location', 'destination_address', 'truck_arrangement', 'truck_type', 'truck_count', 'haul_type', 'plate_number', 'hauler', 'driver_name', 'driver_contact_number', 'requested_date', 'preferred_time_window', 'estimated_duration', 'scheduled_at', 'company_name', 'contact_person', 'email', 'phone', 'remarks', 'status', 'consent_at'];

    protected function casts(): array
    {
        return ['requested_date' => 'date', 'scheduled_at' => 'datetime', 'consent_at' => 'datetime', 'status' => BookingStatus::class];
    }

    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }

    public function containers(): HasMany
    {
        return $this->hasMany(BookingContainer::class);
    }

    public function statusHistory(): HasMany
    {
        return $this->hasMany(BookingStatusHistory::class);
    }
}
