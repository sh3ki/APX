<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class YardBooking extends Model
{
    use HasFactory;

    protected $table = 'bookings';

    protected $fillable = ['reference_number', 'user_id', 'container_yard_id', 'transaction_type', 'shipping_line_id', 'container_type_id', 'booking_slot_id', 'container_number', 'is_empty', 'truck_plate_number', 'affiliation_id', 'client_notes', 'rate', 'status'];
    protected function casts(): array { return ['is_empty' => 'boolean', 'rate' => 'decimal:2']; }
    public function user(): BelongsTo { return $this->belongsTo(User::class); }
    public function yard(): BelongsTo { return $this->belongsTo(ContainerYard::class, 'container_yard_id'); }
    public function shippingLine(): BelongsTo { return $this->belongsTo(ShippingLine::class); }
    public function containerType(): BelongsTo { return $this->belongsTo(ContainerType::class); }
    public function bookingSlot(): BelongsTo { return $this->belongsTo(ContainerYardBookingSlot::class, 'booking_slot_id'); }
    public function affiliation(): BelongsTo { return $this->belongsTo(Affiliation::class); }
}
