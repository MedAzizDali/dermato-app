<?php

namespace App\Services;

use App\Repositories\MedicalRecordRepository;

class MedicalRecordService
{
    public function __construct(protected MedicalRecordRepository $repository) {}

    public function getRecordsByPatient($patientId)
    {
        return $this->repository->getAllByPatient($patientId);
    }

    public function createRecord(array $data, $files = [])
    {
        $imagePaths = [];
        if ($files) {
            foreach ($files as $file) {
                $imagePaths[] = $file->store('medical-records', 'public');
            }
        }
        $data['images'] = $imagePaths;
        return $this->repository->create($data);
    }
}
