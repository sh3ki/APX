<?php

namespace App\Notifications;

use App\Models\ContactInquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewInquiryForAdmin extends Notification
{
    use Queueable;

    public function __construct(public ContactInquiry $inquiry) {}

    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('New CARGOSPACE inquiry — '.$this->inquiry->reference_number)
            ->greeting('A new contact inquiry was submitted.')
            ->line('Reference: '.$this->inquiry->reference_number)
            ->line('From: '.$this->inquiry->full_name.' ('.$this->inquiry->email.')')
            ->line('Type: '.$this->inquiry->inquiry_type)
            ->action('Open operations portal', url('/admin/inquiries/'.$this->inquiry->id));
    }
}
