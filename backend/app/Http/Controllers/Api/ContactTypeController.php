<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\Contact\ContactTypeResource;
use App\Models\ContactTypes;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ContactTypeController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        return ContactTypeResource::collection(
            ContactTypes::query()->orderBy('name')->get(),
        );
    }
}
