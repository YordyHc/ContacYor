<?php

namespace App\Services;

use App\Models\Contact;
use Illuminate\Support\Facades\DB;

class ContactService
{
    /**
     * @param  array<string, mixed>  $attributes
     */
    public function create(array $attributes, int $createdBy): Contact
    {
        $phones = $attributes['phones'] ?? [];
        $emails = $attributes['emails'] ?? [];
        $types = $attributes['types'] ?? [];

        unset($attributes['phones'], $attributes['emails'], $attributes['types']);

        return DB::transaction(function () use ($attributes, $createdBy, $phones, $emails, $types): Contact {
            $contact = Contact::query()->create([
                ...$attributes,
                'created_by' => $createdBy,
            ]);

            $contact->phones()->createMany($phones);
            $contact->emails()->createMany($emails);

            if ($types !== []) {
                $contact->types()->sync($types);
            }

            return $contact->load(['phones', 'emails', 'types']);
        });
    }
}
