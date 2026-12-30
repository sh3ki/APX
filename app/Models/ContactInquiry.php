<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ContactInquiry extends Model
{
    use HasFactory;

    public const STATUSES = ['New', 'Replied', 'Completed', 'To Follow', 'Closed'];

    protected $fillable = ['reference_number', 'full_name', 'company_name', 'email', 'phone', 'inquiry_type', 'message', 'status', 'consent_at', 'assigned_to', 'replied_at'];

    protected function casts(): array
    {
        return ['consent_at' => 'datetime', 'replied_at' => 'datetime'];
    }

    public function assignee(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }
}
