<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['contact_id', 'email', 'label', 'is_primary'])]
class ContactEmails extends Model
{
    protected $table = 'contact_emails';

    protected function casts(): array
    {
        return [
            'is_primary' => 'boolean',
        ];
    }

    protected function email(): Attribute
    {
        return Attribute::make(
            set: fn (string $value): string => strtolower($value),
        );
    }

    public function contact(): BelongsTo
    {
        return $this->belongsTo(Contact::class);
    }
}
