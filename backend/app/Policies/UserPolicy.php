<?php

namespace App\Policies;

use App\Models\User;
use Illuminate\Auth\Access\Response;

class UserPolicy
{
    public function viewAny(User $user): Response
    {
        return $user->role?->name === 'admin'
            ? Response::allow()
            : Response::deny('Solo los administradores pueden listar usuarios.');
    }

    public function create(User $user): Response
    {
        return $user->role?->name === 'admin'
            ? Response::allow()
            : Response::deny('Solo los administradores pueden crear usuarios.');
    }
}
