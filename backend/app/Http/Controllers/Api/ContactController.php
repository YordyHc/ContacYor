<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Contact\StoreContactRequest;
use App\Http\Requests\Contact\UpdateContactRequest;
use App\Http\Requests\Contact\UploadContactPhotoRequest;
use App\Http\Resources\Contact\ContactResource;
use App\Models\User;
use App\Services\ContactService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Symfony\Component\HttpFoundation\Response;

class ContactController extends Controller
{
    public function index(Request $request, ContactService $contactService): AnonymousResourceCollection
    {
        $filters = $request->validate([
            'search' => ['sometimes', 'string', 'max:150'],
            'dni' => ['sometimes', 'string', 'max:8'],
            'first_name' => ['sometimes', 'string', 'max:100'],
            'last_name' => ['sometimes', 'string', 'max:150'],
            'is_active' => ['sometimes', 'boolean'],
            'per_page' => ['sometimes', 'integer', 'min:1', 'max:100'],
            'page' => ['sometimes', 'integer', 'min:1'],
        ]);

        if (array_key_exists('is_active', $filters)) {
            $filters['is_active'] = filter_var($filters['is_active'], FILTER_VALIDATE_BOOLEAN);
        }

        $perPage = (int) ($filters['per_page'] ?? 15);
        unset($filters['per_page'], $filters['page']);

        return ContactResource::collection($contactService->paginate($filters, $perPage));
    }

    public function store(StoreContactRequest $request, ContactService $contactService): JsonResponse
    {
        $user = $request->user();
        abort_unless($user instanceof User, 401);

        $contact = $contactService->create($request->validated(), $user->getKey());

        return (new ContactResource($contact))->response()->setStatusCode(201);
    }

    public function show(int $id, ContactService $contactService): JsonResponse
    {
        return ContactResource::make($contactService->findById($id))->response();
    }

    public function uploadPhoto(
        UploadContactPhotoRequest $request,
        int $id,
        ContactService $contactService,
    ): JsonResponse {
        $contact = $contactService->updatePhoto($id, $request->file('photo'));

        return ContactResource::make($contact)->response();
    }

    public function update(
        UpdateContactRequest $request,
        int $id,
        ContactService $contactService,
    ): JsonResponse {
        $contact = $contactService->update($id, $request->validated());

        return ContactResource::make($contact)->response();
    }

    public function activate(int $id, ContactService $contactService): JsonResponse
    {
        $contact = $contactService->activate($id);

        return ContactResource::make($contact)->response();
    }

    public function deactivate(int $id, ContactService $contactService): JsonResponse
    {
        $contact = $contactService->deactivate($id);

        return ContactResource::make($contact)->response();
    }

    public function forceDelete(int $id, ContactService $contactService): Response
    {
        $contactService->deletePermanently($id);

        return response()->noContent();
    }
}
