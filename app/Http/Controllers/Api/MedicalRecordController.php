<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\MedicalRecordRequest;
use App\Http\Resources\MedicalRecordResource;
use App\Services\MedicalRecordService;
use Illuminate\Http\Request;

class MedicalRecordController extends Controller
{
    public function __construct(protected MedicalRecordService $service) {}

    public function index(Request $request)
    {
        $request->validate(['patient_id' => 'required|exists:patients,id']);
        $records = $this->service->getRecordsByPatient($request->patient_id);
        return MedicalRecordResource::collection($records);
    }

    public function store(MedicalRecordRequest $request)
    {
        $record = $this->service->createRecord($request->validated(), $request->file('images'));
        return new MedicalRecordResource($record);
    }
}
