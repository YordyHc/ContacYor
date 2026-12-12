<?php

namespace App\Services;

use App\Models\Contact;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Throwable;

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

        $search = trim(mb_strtolower($filters['search'] ?? ''));

        if ($search !== '') {
            $searchTerms = preg_split('/\s+/', $search, -1, PREG_SPLIT_NO_EMPTY);
            $query->where(function ($query) use ($searchTerms): void {
                foreach ($searchTerms as $term) {
                    $query->where(function ($termQuery) use ($term): void {
                        foreach (['dni', 'first_name', 'last_name'] as $field) {
                            $termQuery->orWhereRaw(
                                "LOWER({$field}) LIKE ?",
                                ['%'.$term.'%'],
                            );
                        }
                    });
                }
            });
        }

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
        $photoPath = DB::transaction(function () use ($id): ?string {
            $contact = Contact::withTrashed()->findOrFail($id);
            $photoPath = $contact->photo_path;
            $contact->forceDelete();

            return $photoPath;
        });

        $this->deleteStoredPhoto($photoPath);
    }

    public function updatePhoto(int $id, UploadedFile $photo): Contact
    {
        $contact = $this->findById($id);
        $oldPhotoPath = $contact->photo_path;
        $newPhotoPath = $photo->store('contacts', 'public');

        if ($newPhotoPath === false) {
            throw new RuntimeException('No se pudo guardar la imagen del contacto.');
        }

        try {
            $contact->fill(['photo_path' => $newPhotoPath])->saveOrFail();
        } catch (Throwable $exception) {
            $this->deleteStoredPhoto($newPhotoPath);
            throw $exception;
        }

        $updatedContact = $this->findById($id);
        $this->deleteStoredPhoto($oldPhotoPath);

        return $updatedContact;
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

    private function deleteStoredPhoto(?string $path): void
    {
        if ($path === null || ! str_starts_with($path, 'contacts/') || str_contains($path, '..')) {
            return;
        }

        if (! Storage::disk('public')->delete($path)) {
            Log::warning('No se pudo eliminar una foto de contacto del almacenamiento público.', [
                'path' => $path,
            ]);
        }
    }
}
