<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable(['dni', 'first_name', 'last_name', 'photo_path', 'is_active', 'created_by'])]
class Contact extends Model
{
    use SoftDeletes;

    protected $table = 'contacts';

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
        ];
    }

    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function phones(): HasMany
    {
        return $this->hasMany(ContactPhones::class, 'contact_id');
    }

    public function emails(): HasMany
    {
        return $this->hasMany(ContactEmails::class, 'contact_id');
    }

    public function types(): BelongsToMany
    {
        return $this->belongsToMany(
            ContactTypes::class,
            'contact_type_assignments',
            'contact_id',
            'contact_type_id',
        );
    }
}
