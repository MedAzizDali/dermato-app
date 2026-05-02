<?php

namespace App\Repositories;

use App\Models\MedicalRecord;
use Illuminate\Database\Eloquent\Collection;

class MedicalRecordRepository
{
    public function getAllByPatient($patientId): Collection
    {
        return MedicalRecord::with('doctor')
            ->where('patient_id', $patientId)
            ->latest()
            ->get();
    }

    public function create(array $data): MedicalRecord
    {
        return MedicalRecord::create($data);
    }
}
