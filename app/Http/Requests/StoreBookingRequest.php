<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Carbon;
use Illuminate\Validation\Rule;

class StoreBookingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $numbers = $this->input('container_numbers', []);
        if (is_array($numbers)) {
            $this->merge([
                'container_numbers' => array_values(array_filter(
                    array_map(fn ($number) => strtoupper(preg_replace('/\s+/', '', (string) $number)), $numbers),
                    fn ($number) => $number !== '',
                )),
            ]);
        }
    }

    public function rules(): array
    {
        return [
            'service_id' => ['required', 'integer', Rule::exists('services', 'id')->where('is_active', true)],
            'submission_key' => ['required', 'uuid'],
            'operation_type' => ['required', Rule::in(['Yard handling', 'Loading', 'Unloading', 'Storage', 'Pickup', 'Delivery', 'Pickup and delivery'])],
            'description' => ['nullable', 'string', 'max:500'],
            'special_requirements' => ['nullable', 'string', 'max:1000'],
            'container_count' => ['required', 'integer', 'min:1', 'max:500'],
            'container_size' => ['nullable', Rule::in(['20 ft', '40 ft', '45 ft', 'Other'])],
            'container_type' => ['nullable', 'string', 'max:80'],
            'cargo_type' => ['nullable', 'string', 'max:100'],
            'container_numbers' => ['nullable', 'array', 'max:500'],
            'container_numbers.*' => ['string', 'regex:/^[A-Z]{4}\d{7}$/', function ($attribute, $value, $fail) {
                if (! $this->validContainerCheckDigit($value)) {
                    $fail('The container number checksum is invalid. Leave this blank if the number is not yet known.');
                }
            }],
            'origin_location' => [Rule::requiredIf(fn () => in_array($this->input('operation_type'), ['Pickup', 'Delivery', 'Pickup and delivery'], true)), 'nullable', 'string', 'max:180'],
            'origin_address' => ['nullable', 'string', 'max:1000'],
            'destination_location' => [Rule::requiredIf(fn () => in_array($this->input('operation_type'), ['Delivery', 'Pickup and delivery'], true)), 'nullable', 'string', 'max:180'],
            'destination_address' => ['nullable', 'string', 'max:1000'],
            'truck_arrangement' => ['required', Rule::in(['apx', 'own'])],
            'truck_type' => ['nullable', 'string', 'max:80'],
            'truck_count' => ['nullable', 'integer', 'min:1', 'max:500'],
            'haul_type' => ['nullable', 'string', 'max:80'],
            'plate_number' => ['nullable', 'string', 'max:32'],
            'hauler' => ['nullable', 'string', 'max:160'],
            'driver_name' => ['nullable', 'string', 'max:160'],
            'driver_contact_number' => ['nullable', 'string', 'max:40'],
            'requested_date' => ['nullable', 'date_format:Y-m-d', function ($attribute, $value, $fail) {
                if ($value && Carbon::parse($value)->lt(Carbon::today('Asia/Manila'))) {
                    $fail('Choose today or a future date in Asia/Manila time.');
                }
            }],
            'preferred_time_window' => ['nullable', 'string', 'max:60'],
            'estimated_duration' => ['nullable', 'string', 'max:60'],
            'company_name' => ['required', 'string', 'max:180'],
            'contact_person' => ['required', 'string', 'max:160'],
            'email' => ['required', 'email:rfc', 'max:254'],
            'phone' => ['required', 'string', 'regex:/^[0-9+() .-]{7,40}$/'],
            'remarks' => ['nullable', 'string', 'max:2000'],
            'consent' => ['accepted'],
            'website' => ['nullable', 'max:0'],
        ];
    }

    private function validContainerCheckDigit(string $identifier): bool
    {
        $letters = array_flip(range('A', 'Z'));
        $values = [10, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 34, 35, 36, 37, 38];
        $sum = 0;
        foreach (str_split(substr($identifier, 0, 10)) as $index => $character) {
            $value = ctype_digit($character) ? (int) $character : ($values[$letters[$character] ?? -1] ?? 0);
            $sum += $value * (2 ** $index);
        }

        return ($sum % 11) % 10 === (int) $identifier[10];
    }
}
