<?php

namespace App\Enums;

enum BookingStatus: string
{
    case Pending = 'Pending';
    case UnderReview = 'Under Review';
    case Confirmed = 'Confirmed';
    case InProgress = 'In Progress';
    case Completed = 'Completed';
    case Rejected = 'Rejected';
    case Cancelled = 'Cancelled';

    /** @return list<self> */
    public function next(): array
    {
        return match ($this) {
            self::Pending => [self::UnderReview, self::Rejected, self::Cancelled],
            self::UnderReview => [self::Confirmed, self::Rejected, self::Cancelled],
            self::Confirmed => [self::InProgress, self::Cancelled],
            self::InProgress => [self::Completed, self::Cancelled],
            default => [],
        };
    }
}
