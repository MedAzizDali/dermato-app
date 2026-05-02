<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\PatientRequest;
use App\Http\Resources\PatientResource;
use App\Models\Patient;
use App\Services\PatientService;
use Illuminate\Http\Request;

class PatientController extends Controller
{
    public function __construct(protected PatientService $service) {}

    public function index(Request $request)
    {
        $patients = $this->service->getAllPatients($request->search, $request->per_page ?? 10);
        return PatientResource::collection($patients);
    }

    public function store(PatientRequest $request)
    {
        $patient = $this->service->createPatient($request->validated());
        return new PatientResource($patient);
    }

    public function show(Patient $patient)
    {
        $patient->load(['appointments.doctor', 'medicalRecords.doctor']);
        return new PatientResource($patient);
    }

    public function update(PatientRequest $request, Patient $patient)
    {
        $patient = $this->service->updatePatient($patient, $request->validated());
        return new PatientResource($patient);
    }

    public function destroy(Patient $patient)
    {
        $this->service->deletePatient($patient);
        return response()->json(['message' => 'Patient deleted successfully']);
    }
}
