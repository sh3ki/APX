<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RegistrationAttachment extends Model
{
    protected $fillable = ['file_path', 'original_name', 'mime_type', 'size_bytes'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
