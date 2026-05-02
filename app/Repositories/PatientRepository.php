<?php

namespace App\Repositories;

use App\Models\Patient;
use Illuminate\Pagination\LengthAwarePaginator;

class PatientRepository
{
    public function getAll($search = null, $perPage = 10): LengthAwarePaginator
    {
        $query = Patient::query();
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }
        return $query->latest()->paginate($perPage);
    }

    public function findById($id): ?Patient
    {
        return Patient::find($id);
    }

    public function create(array $data): Patient
    {
        return Patient::create($data);
    }

    public function update(Patient $patient, array $data): Patient
    {
        $patient->update($data);
        return $patient;
    }

    public function delete(Patient $patient): bool
    {
        return $patient->delete();
    }
}
