<?php

namespace App\Services;

use App\Models\Contact;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;

class ContactService
{
    /**
     * @param  array<string, mixed>  $filters
     */
    public function paginate(array $filters, int $perPage): LengthAwarePaginator
    {
        $query = Contact::query()
            ->with(['phones', 'emails', 'types'])
            ->where('is_active', $filters['is_active'] ?? true);

        foreach (['dni', 'first_name', 'last_name'] as $field) {
            if (isset($filters[$field]) && $filters[$field] !== '') {
                $query->whereRaw(
                    "LOWER({$field}) LIKE ?",
                    ['%'.mb_strtolower($filters[$field]).'%'],
                );
            }
        }

        return $query->orderByDesc('id')->paginate($perPage)->withQueryString();
    }

    public function findById(int $id): Contact
    {
        return Contact::query()
            ->with(['phones', 'emails', 'types'])
            ->findOrFail($id);
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function update(int $id, array $attributes): Contact
    {
        return DB::transaction(function () use ($id, $attributes): Contact {
            $contact = $this->findById($id);
            $hasPhones = array_key_exists('phones', $attributes);
            $hasEmails = array_key_exists('emails', $attributes);
            $hasTypes = array_key_exists('types', $attributes);
            $phones = $attributes['phones'] ?? [];
            $emails = $attributes['emails'] ?? [];
            $types = $attributes['types'] ?? [];

            unset($attributes['phones'], $attributes['emails'], $attributes['types']);

            $contact->fill($attributes)->save();

            if ($hasPhones) {
                $contact->phones()->delete();
                $contact->phones()->createMany($phones);
            }

            if ($hasEmails) {
                $contact->emails()->delete();
                $contact->emails()->createMany($emails);
            }

            if ($hasTypes) {
                $contact->types()->sync($types);
            }

            return $this->findById($id);
        });
    }

    public function deactivate(int $id): Contact
    {
        return $this->changeActiveState($id, false);
    }

    public function activate(int $id): Contact
    {
        return $this->changeActiveState($id, true);
    }

    private function changeActiveState(int $id, bool $isActive): Contact
    {
        $contact = $this->findById($id);
        $contact->update(['is_active' => $isActive]);

        return $this->findById($id);
    }

    public function deletePermanently(int $id): void
    {
        DB::transaction(function () use ($id): void {
            Contact::withTrashed()->findOrFail($id)->forceDelete();
        });
    }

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
