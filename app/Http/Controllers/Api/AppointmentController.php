<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\AppointmentRequest;
use App\Http\Resources\AppointmentResource;
use App\Models\Appointment;
use App\Services\AppointmentService;
use Illuminate\Http\Request;

class AppointmentController extends Controller
{
    public function __construct(protected AppointmentService $service) {}

    public function index(Request $request)
    {
        $appointments = $this->service->getAllAppointments($request->all());
        return AppointmentResource::collection($appointments);
    }

    public function store(AppointmentRequest $request)
    {
        $appointment = $this->service->createAppointment($request->validated());
        return new AppointmentResource($appointment);
    }

    public function show(Appointment $appointment)
    {
        return new AppointmentResource($appointment);
    }

    public function update(AppointmentRequest $request, Appointment $appointment)
    {
        $appointment = $this->service->updateAppointment($appointment, $request->validated());
        return new AppointmentResource($appointment);
    }

    public function destroy(Appointment $appointment)
    {
        $this->service->deleteAppointment($appointment);
        return response()->json(['message' => 'Appointment deleted successfully']);
    }
}
