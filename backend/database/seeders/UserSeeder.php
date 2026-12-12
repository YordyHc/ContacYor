<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Role;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use InvalidArgumentException;

class UserSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $name = trim((string) env('SEED_USER_NAME', 'ContacYor Admin'));
        $email = mb_strtolower(trim((string) env('SEED_USER_EMAIL')));
        $password = (string) env('SEED_USER_PASSWORD');

        if (
            $name === ''
            || $email === ''
            || filter_var($email, FILTER_VALIDATE_EMAIL) === false
            || $password === ''
        ) {
            throw new InvalidArgumentException(
                'Configure SEED_USER_EMAIL and SEED_USER_PASSWORD before running this seeder.',
            );
        }

        $user = User::firstOrNew(['email' => $email]);
        $user->name = $name;

        if (! $user->exists || ! Hash::check($password, $user->password)) {
            $user->password = $password;
        }

        $user->role()->associate(
            Role::query()->where('name', 'admin')->firstOrFail(),
        );
        $user->save();
    }
}
