<?php

namespace App\Services;

use App\Models\Appointment;
use App\Repositories\AppointmentRepository;
use Illuminate\Validation\ValidationException;

class AppointmentService
{
    public function __construct(protected AppointmentRepository $repository) {}

    public function getAllAppointments($filters = [])
    {
        return $this->repository->getAll($filters);
    }

    public function createAppointment(array $data)
    {
        if ($this->repository->hasConflict($data['doctor_id'], $data['start_time'], $data['end_time'])) {
            throw ValidationException::withMessages(['start_time' => ['Double booking detected.']]);
        }
        return $this->repository->create($data);
    }

    public function updateAppointment(Appointment $appointment, array $data)
    {
        if ($this->repository->hasConflict($data['doctor_id'] ?? $appointment->doctor_id, $data['start_time'] ?? $appointment->start_time, $data['end_time'] ?? $appointment->end_time, $appointment->id)) {
            throw ValidationException::withMessages(['start_time' => ['Double booking detected.']]);
        }
        return $this->repository->update($appointment, $data);
    }

    public function deleteAppointment(Appointment $appointment)
    {
        return $this->repository->delete($appointment);
    }
}
