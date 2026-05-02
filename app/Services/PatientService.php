<?php

namespace App\Services;

use App\Models\Patient;
use App\Repositories\PatientRepository;

class PatientService
{
    public function __construct(protected PatientRepository $repository) {}

    public function getAllPatients($search = null, $perPage = 10)
    {
        return $this->repository->getAll($search, $perPage);
    }

    public function getPatientById($id)
    {
        return $this->repository->findById($id);
    }

    public function createPatient(array $data)
    {
        return $this->repository->create($data);
    }

    public function updatePatient(Patient $patient, array $data)
    {
        return $this->repository->update($patient, $data);
    }

    public function deletePatient(Patient $patient)
    {
        return $this->repository->delete($patient);
    }
}
