<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\Patient;
use Carbon\Carbon;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function __invoke(Request $request)
    {
        $today = Carbon::today();
        return response()->json([
            'stats' => [
                'total_patients' => Patient::count(),
                'appointments_today' => Appointment::whereDate('start_time', $today)->count(),
                'upcoming_appointments' => Appointment::where('start_time', '>', Carbon::now())
                    ->where('status', 'scheduled')
                    ->count(),
            ],
            'today_appointments' => Appointment::with('patient')
                ->whereDate('start_time', $today)
                ->orderBy('start_time')
                ->get(),
        ]);
    }
}
