<?php

namespace App\Repositories;

use App\Models\Appointment;
use Illuminate\Database\Eloquent\Collection;

class AppointmentRepository
{
    public function getAll($filters = []): Collection
    {
        $query = Appointment::query()->with(['patient', 'doctor']);
        if (isset($filters['start_date']) && isset($filters['end_date'])) {
            $query->whereBetween('start_time', [$filters['start_date'], $filters['end_date']]);
        }
        if (isset($filters['doctor_id'])) {
            $query->where('doctor_id', $filters['doctor_id']);
        }
        return $query->get();
    }

    public function findById($id): ?Appointment
    {
        return Appointment::with(['patient', 'doctor'])->find($id);
    }

    public function create(array $data): Appointment
    {
        return Appointment::create($data);
    }

    public function update(Appointment $appointment, array $data): Appointment
    {
        $appointment->update($data);
        return $appointment;
    }

    public function delete(Appointment $appointment): bool
    {
        return $appointment->delete();
    }

    public function hasConflict($doctorId, $startTime, $endTime, $excludeId = null): bool
    {
        $query = Appointment::where('doctor_id', $doctorId)
            ->where('status', 'scheduled')
            ->where(function ($q) use ($startTime, $endTime) {
                $q->where(function ($q2) use ($startTime, $endTime) {
                    $q2->where('start_time', '>=', $startTime)
                       ->where('start_time', '<', $endTime);
                })->orWhere(function ($q2) use ($startTime, $endTime) {
                    $q2->where('end_time', '>', $startTime)
                       ->where('end_time', '<=', $endTime);
                })->orWhere(function ($q2) use ($startTime, $endTime) {
                    $q2->where('start_time', '<=', $startTime)
                       ->where('end_time', '>=', $endTime);
                });
            });
        if ($excludeId) {
            $query->where('id', '!=', $excludeId);
        }
        return $query->exists();
    }
}
