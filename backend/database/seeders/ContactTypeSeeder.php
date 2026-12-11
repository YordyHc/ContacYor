<?php

namespace Database\Seeders;

use App\Models\ContactTypes;
use Illuminate\Database\Seeder;

class ContactTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $types = [
            [
                'name' => 'Cliente',
                'description' => 'Persona o empresa que recibe productos o servicios.',
            ],
            [
                'name' => 'Proveedor',
                'description' => 'Persona o empresa que suministra productos o presta servicios.',
            ],
        ];

        foreach ($types as $type) {
            ContactTypes::updateOrCreate(
                ['name' => $type['name']],
                ['description' => $type['description']],
            );
        }
    }
}
