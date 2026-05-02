<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PatientResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'phone' => $this->phone,
            'email' => $this->email,
            'dob' => $this->dob,
            'gender' => $this->gender,
            'notes' => $this->notes,
            'appointments' => AppointmentResource::collection($this->whenLoaded('appointments')),
            'medical_records' => MedicalRecordResource::collection($this->whenLoaded('medicalRecords')),
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
