<?php

namespace App\Http\Resources\Contact;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ContactResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'dni' => $this->dni,
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'photo_path' => $this->photo_path,
            'photo_url' => $this->photo_path === null
                ? null
                : asset('storage/'.$this->photo_path),
            'is_active' => $this->is_active,
            'phones' => $this->whenLoaded('phones', fn () => $this->phones->map(fn ($phone) => [
                'id' => $phone->id,
                'phone' => $phone->phone,
                'label' => $phone->label,
                'is_primary' => $phone->is_primary,
            ])->values()),
            'emails' => $this->whenLoaded('emails', fn () => $this->emails->map(fn ($email) => [
                'id' => $email->id,
                'email' => $email->email,
                'label' => $email->label,
                'is_primary' => $email->is_primary,
            ])->values()),
            'types' => $this->whenLoaded('types', fn () => $this->types->map(fn ($type) => [
                'id' => $type->id,
                'name' => $type->name,
                'description' => $type->description,
            ])->values()),
        ];
    }
}
