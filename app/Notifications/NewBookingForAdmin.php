<?php

namespace App\Notifications;

use App\Models\Booking;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewBookingForAdmin extends Notification
{
    use Queueable;

    public function __construct(public Booking $booking) {}

    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('New CARGOSPACE service request — '.$this->booking->reference_number)
            ->greeting('A new service request was submitted.')
            ->line('Reference: '.$this->booking->reference_number)
            ->line('Service: '.$this->booking->service->name)
            ->line('Company: '.$this->booking->company_name)
            ->line('Requested date: '.($this->booking->requested_date?->format('F j, Y') ?? 'Not specified'))
            ->action('Open operations portal', url('/admin/bookings/'.$this->booking->id));
    }
}
