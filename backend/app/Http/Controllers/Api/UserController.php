<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\User\StoreUserRequest;
use App\Http\Resources\User\UserResource;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class UserController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $filters = $request->validate([
            'search' => ['sometimes', 'string', 'max:150'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:100'],
            'page' => ['sometimes', 'integer', 'min:1'],
        ]);

        $query = User::query()
            ->select(['id', 'name', 'email', 'role_id'])
            ->with('role');

        $search = trim($filters['search'] ?? '');

        if ($search !== '') {
            $search = mb_strtolower($search);
            $query->where(function ($query) use ($search): void {
                $query->whereRaw('LOWER(name) LIKE ?', ['%' . $search . '%'])
                    ->orWhereRaw('LOWER(email) LIKE ?', ['%' . $search . '%']);
            });
        }

        $perPage = (int) ($filters['per_page'] ?? 15);

        return UserResource::collection(
            $query->orderByDesc('id')->paginate($perPage)->withQueryString(),
        );
    }

    public function store(StoreUserRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $user = new User([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => $validated['password'],
        ]);
        $role = Role::query()->where('name', $validated['role'])->firstOrFail();
        $user->role()->associate($role);
        $user->save();

        return response()->json(['user' => $user->load('role')], 201);
    }
}
