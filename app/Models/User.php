<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Carbon;
use Laravel\Fortify\Contracts\PasskeyUser;
use Laravel\Fortify\PasskeyAuthenticatable;
use Laravel\Fortify\TwoFactorAuthenticatable;

/**
 * @property int $id
 * @property string $name
 * @property string $email
 * @property Carbon|null $email_verified_at
 * @property string $password
 * @property string|null $two_factor_secret
 * @property string|null $two_factor_recovery_codes
 * @property Carbon|null $two_factor_confirmed_at
 * @property string|null $remember_token
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['name', 'email', 'profile_picture_path', 'google_id', 'username', 'password', 'role', 'is_active', 'is_admin', 'is_container_yard_admin', 'container_yard_id', 'company_name', 'business_address', 'company_type', 'contact_person', 'position', 'mobile_number', 'registration_status'])]
#[Hidden(['password', 'two_factor_secret', 'two_factor_recovery_codes', 'remember_token'])]
class User extends Authenticatable implements MustVerifyEmail, PasskeyUser
{
    public const REGISTRATION_PENDING = 'pending';

    public const REGISTRATION_APPROVED = 'approved';

    public const REGISTRATION_INACTIVE = 'inactive';

    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable, PasskeyAuthenticatable, TwoFactorAuthenticatable;

    protected static function booted(): void
    {
        static::saving(function (self $user): void {
            if ($user->is_admin && $user->is_container_yard_admin) {
                throw new \InvalidArgumentException('A user cannot be both an admin and a container-yard admin.');
            }
            if ($user->is_admin) {
                $user->role = 'admin';
            } elseif ($user->is_container_yard_admin) {
                $user->role = 'yard_admin';
            } else {
                $user->role = 'client';
            }
        });
    }

    public function isAdministrator(): bool
    {
        return $this->is_active && $this->is_admin && ! $this->is_container_yard_admin;
    }

    public function isContainerYardAdministrator(): bool
    {
        return $this->is_active && $this->is_container_yard_admin && ! $this->is_admin;
    }

    public function registrationAttachments(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(RegistrationAttachment::class);
    }

    public function wallet(): \Illuminate\Database\Eloquent\Relations\HasOne
    {
        return $this->hasOne(Wallet::class);
    }

    public function yardBookings(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(YardBooking::class);
    }

    public function containerYard(): \Illuminate\Database\Eloquent\Relations\BelongsTo
    {
        return $this->belongsTo(ContainerYard::class);
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'is_active' => 'boolean',
            'is_admin' => 'boolean',
            'is_container_yard_admin' => 'boolean',
            'password' => 'hashed',
            'two_factor_confirmed_at' => 'datetime',
        ];
    }
}
