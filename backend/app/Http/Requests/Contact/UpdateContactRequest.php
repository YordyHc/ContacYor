<?php

namespace App\Http\Requests\Contact;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateContactRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'dni' => [
                'sometimes',
                'required',
                'string',
                'digits:8',
                Rule::unique('contacts', 'dni')->ignore($this->route('id')),
            ],
            'first_name' => ['sometimes', 'required', 'string', 'max:100'],
            'last_name' => ['sometimes', 'required', 'string', 'max:150'],
            'photo_path' => ['sometimes', 'nullable', 'string', 'max:255'],
            'is_active' => ['sometimes', 'boolean'],
            'phones' => ['sometimes', 'array'],
            'phones.*' => ['required', 'array:phone,label,is_primary'],
            'phones.*.phone' => ['required', 'string', 'max:9', 'distinct'],
            'phones.*.label' => ['sometimes', 'nullable', 'string', 'max:30'],
            'phones.*.is_primary' => ['sometimes', 'boolean'],
            'emails' => ['sometimes', 'array'],
            'emails.*' => ['required', 'array:email,label,is_primary'],
            'emails.*.email' => ['required', 'email', 'max:255', 'distinct:ignore_case'],
            'emails.*.label' => ['sometimes', 'nullable', 'string', 'max:30'],
            'emails.*.is_primary' => ['sometimes', 'boolean'],
            'types' => ['sometimes', 'array'],
            'types.*' => ['required', 'integer', 'distinct', 'exists:contact_types,id'],
        ];
    }
}
