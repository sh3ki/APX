<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CompanySetting extends Model
{
    protected $fillable = ['key', 'value'];

    /** @return array<string, string> */
    public static function publicValues(): array
    {
        return static::query()->pluck('value', 'key')->all();
    }
}
