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
            ->subject('APX booking request received — '.$this->booking->reference_number)
            ->greeting('Hello '.$this->booking->contact_person.',')
            ->line('APX Systems Logistics has received your service request.')
            ->line('Reference: '.$this->booking->reference_number)
            ->line('Service: '.$this->booking->service->name)
            ->line('Status: Pending review. A requested schedule is not confirmed until APX confirms it.')
            ->line('The APX team will follow up using the contact details you provided.');
    }
}
