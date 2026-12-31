<?php

namespace App\Notifications;

use App\Models\Booking;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class BookingStatusChanged extends Notification
{
    use Queueable;

    public function __construct(public Booking $booking) {}

    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        $mail = (new MailMessage)
            ->subject('CARGOSPACE booking update — '.$this->booking->reference_number)
            ->greeting('Hello '.$this->booking->contact_person.',')
            ->line('The status of your CARGOSPACE service request has been updated.')
            ->line('Reference: '.$this->booking->reference_number)
            ->line('Status: '.$this->booking->status->value);
        if ($this->booking->scheduled_at) {
            $mail->line('Schedule: '.$this->booking->scheduled_at->timezone('Asia/Manila')->format('F j, Y g:i A').' (Asia/Manila)');
        }

        return $mail;
    }
}
