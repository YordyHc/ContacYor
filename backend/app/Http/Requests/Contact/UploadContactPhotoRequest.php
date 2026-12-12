<?php

namespace App\Http\Requests\Contact;

use Illuminate\Foundation\Http\FormRequest;

class UploadContactPhotoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'photo' => [
                'required',
                'file',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'min:1',
                'max:5120',
                'dimensions:min_width=100,min_height=100,max_width=4096,max_height=4096',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'photo.required' => 'La imagen es obligatoria.',
            'photo.file' => 'El archivo enviado no es válido.',
            'photo.image' => 'El archivo debe ser una imagen válida.',
            'photo.mimes' => 'La imagen debe estar en formato JPG, JPEG, PNG o WebP.',
            'photo.min' => 'La imagen debe pesar al menos 1 KB.',
            'photo.max' => 'La imagen no puede superar los 5 MB.',
            'photo.dimensions' => 'La imagen debe medir entre 100×100 y 4096×4096 píxeles.',
        ];
    }
}
