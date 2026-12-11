<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Contact\StoreContactRequest;
use App\Http\Resources\Contact\ContactResource;
use App\Models\User;
use App\Services\ContactService;
use Illuminate\Http\JsonResponse;

class ContactController extends Controller
{
    public function store(StoreContactRequest $request, ContactService $contactService): JsonResponse
    {
        $user = $request->user();
        abort_unless($user instanceof User, 401);

        $contact = $contactService->create($request->validated(), $user->getKey());

        return (new ContactResource($contact))->response()->setStatusCode(201);
    }
}
