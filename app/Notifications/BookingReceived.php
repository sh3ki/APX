<?php

namespace App\Notifications;

use App\Models\Booking;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class BookingReceived extends Notification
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
            ->subject('CARGOSPACE booking request received — '.$this->booking->reference_number)
            ->greeting('Hello '.$this->booking->contact_person.',')
            ->line('CARGOSPACE BOOKING has received your service request.')
            ->line('Reference: '.$this->booking->reference_number)
            ->line('Service: '.$this->booking->service->name)
            ->line('Status: Pending review. A requested schedule is not confirmed until CARGOSPACE confirms it.')
            ->line('The CARGOSPACE team will follow up using the contact details you provided.');
    }
}
