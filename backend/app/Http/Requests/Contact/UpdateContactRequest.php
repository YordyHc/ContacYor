<?php

namespace App\Http\Requests\Contact;

use App\Models\Contact;
use Illuminate\Contracts\Validation\Validator;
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
            'types' => ['sometimes', 'array', 'min:1'],
            'types.*' => ['required', 'integer', 'distinct', 'exists:contact_types,id'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $data = $this->all();

            if (! array_key_exists('phones', $data) && ! array_key_exists('emails', $data)) {
                return;
            }

            $contact = Contact::query()
                ->withCount(['phones', 'emails'])
                ->findOrFail((int) $this->route('id'));

            $phoneCount = array_key_exists('phones', $data)
                ? (is_array($data['phones']) ? count($data['phones']) : 0)
                : $contact->phones_count;
            $emailCount = array_key_exists('emails', $data)
                ? (is_array($data['emails']) ? count($data['emails']) : 0)
                : $contact->emails_count;

            if ($phoneCount === 0 && $emailCount === 0) {
                $validator->errors()->add('phones', 'El contacto debe conservar al menos un teléfono o un correo electrónico.');
            }
        });
    }

    public function messages(): array
    {
        return [
            'dni.required' => 'El DNI es obligatorio.',
            'dni.string' => 'El DNI debe ser texto.',
            'dni.digits' => 'El DNI debe tener exactamente 8 dígitos.',
            'dni.unique' => 'Ya existe otro contacto registrado con este DNI.',
            'first_name.required' => 'El nombre es obligatorio.',
            'first_name.string' => 'El nombre debe ser texto.',
            'first_name.max' => 'El nombre no puede superar los 100 caracteres.',
            'last_name.required' => 'Los apellidos son obligatorios.',
            'last_name.string' => 'Los apellidos deben ser texto.',
            'last_name.max' => 'Los apellidos no pueden superar los 150 caracteres.',
            'photo_path.string' => 'La ruta de la foto debe ser texto.',
            'photo_path.max' => 'La ruta de la foto no puede superar los 255 caracteres.',
            'is_active.boolean' => 'El estado activo debe ser un valor booleano.',
            'phones.array' => 'Los teléfonos deben enviarse en una lista.',
            'phones.*.required' => 'Cada teléfono es obligatorio.',
            'phones.*.array' => 'Cada teléfono debe incluir sus datos en un objeto.',
            'phones.*.phone.required' => 'El número de teléfono es obligatorio.',
            'phones.*.phone.string' => 'El número de teléfono debe ser texto.',
            'phones.*.phone.max' => 'El número de teléfono no puede superar los 9 caracteres.',
            'phones.*.phone.distinct' => 'No se puede repetir un número de teléfono.',
            'phones.*.label.string' => 'La etiqueta del teléfono debe ser texto.',
            'phones.*.label.max' => 'La etiqueta del teléfono no puede superar los 30 caracteres.',
            'phones.*.is_primary.boolean' => 'El indicador de teléfono principal debe ser un valor booleano.',
            'emails.array' => 'Los correos electrónicos deben enviarse en una lista.',
            'emails.*.required' => 'Cada correo electrónico es obligatorio.',
            'emails.*.array' => 'Cada correo electrónico debe incluir sus datos en un objeto.',
            'emails.*.email.required' => 'La dirección de correo electrónico es obligatoria.',
            'emails.*.email.email' => 'La dirección de correo electrónico no tiene un formato válido.',
            'emails.*.email.max' => 'La dirección de correo electrónico no puede superar los 255 caracteres.',
            'emails.*.email.distinct' => 'No se puede repetir una dirección de correo electrónico.',
            'emails.*.label.string' => 'La etiqueta del correo electrónico debe ser texto.',
            'emails.*.label.max' => 'La etiqueta del correo electrónico no puede superar los 30 caracteres.',
            'emails.*.is_primary.boolean' => 'El indicador de correo principal debe ser un valor booleano.',
            'types.array' => 'Los tipos de contacto deben enviarse en una lista.',
            'types.min' => 'Debe conservar al menos un tipo de contacto.',
            'types.*.required' => 'Cada tipo de contacto es obligatorio.',
            'types.*.integer' => 'El ID del tipo de contacto debe ser un número entero.',
            'types.*.distinct' => 'No se puede repetir un tipo de contacto.',
            'types.*.exists' => 'El tipo de contacto seleccionado no existe.',
        ];
    }
}
