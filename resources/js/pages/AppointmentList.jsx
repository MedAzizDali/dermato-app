import React, { useState, useEffect } from 'react';
import {
  Box, Paper, Typography, Button, IconButton, Chip, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, MenuItem, Grid, Alert, ToggleButton, ToggleButtonGroup
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon, Edit as EditIcon, CalendarMonth, List as ListIcon } from '@mui/icons-material';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import api from '../services/api';
import dayjs from 'dayjs';

const AppointmentList = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [view, setView] = useState('list'); // 'list' or 'calendar'
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');
  const [editingApt, setEditingApt] = useState(null);
  const [formData, setFormData] = useState({ patient_id: '', doctor_id: '', start_time: '', end_time: '', status: 'scheduled', notes: '' });

  const fetchData = async () => {
    const [aptRes, patRes, docRes] = await Promise.all([
      api.get('/appointments'),
      api.get('/patients?per_page=100'),
      api.get('/doctors')
    ]);
    setAppointments(aptRes.data.data);
    setPatients(patRes.data.data);
    setDoctors(docRes.data);
  };

  useEffect(() => { fetchData(); }, []);

  const handleOpen = (apt = null) => {
    if (apt) {
      setEditingApt(apt);
      setFormData({
        patient_id: apt.patient_id, doctor_id: apt.doctor_id, status: apt.status, notes: apt.notes || '',
        start_time: dayjs(apt.start_time).format('YYYY-MM-DDTHH:mm'), end_time: dayjs(apt.end_time).format('YYYY-MM-DDTHH:mm'),
      });
    } else {
      setEditingApt(null);
      setFormData({ patient_id: '', doctor_id: '', start_time: '', end_time: '', status: 'scheduled', notes: '' });
    }
    setOpen(true);
    setError('');
  };

  const handleSave = async () => {
    try {
      if (editingApt) await api.put(`/appointments/${editingApt.id}`, formData);
      else await api.post('/appointments', formData);
      setOpen(false);
      fetchData();
    } catch (err) { setError(err.response?.data?.message || 'Error saving appointment.'); }
  };

  const calendarEvents = appointments.map(apt => ({
    id: apt.id,
    title: `${apt.patient?.name} (Dr. ${apt.doctor?.name})`,
    start: apt.start_time,
    end: apt.end_time,
    extendedProps: { ...apt }
  }));

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3, alignItems: 'center' }}>
        <Typography variant="h5">Appointments</Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <ToggleButtonGroup value={view} exclusive onChange={(e, v) => v && setView(v)} size="small">
            <ToggleButton value="list"><ListIcon /></ToggleButton>
            <ToggleButton value="calendar"><CalendarMonth /></ToggleButton>
          </ToggleButtonGroup>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()}>Book Appointment</Button>
        </Box>
      </Box>

      {view === 'list' ? (
        <Grid container spacing={2}>
          {appointments.map((apt) => (
            <Grid item xs={12} sm={6} md={4} key={apt.id}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold">{apt.patient?.name}</Typography>
                <Typography variant="body2" color="textSecondary">{dayjs(apt.start_time).format('MMM D, YYYY HH:mm')}</Typography>
                <Typography variant="body2" color="textSecondary">Dr. {apt.doctor?.name}</Typography>
                <Box sx={{ mt: 1, display: 'flex', justifyContent: 'space-between' }}>
                  <Chip label={apt.status} size="small" color={apt.status === 'scheduled' ? 'primary' : 'default'} />
                  <IconButton size="small" onClick={() => handleOpen(apt)}><EditIcon fontSize="small" /></IconButton>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Paper sx={{ p: 2 }}>
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            initialView="timeGridWeek"
            headerToolbar={{ left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek,timeGridDay' }}
            events={calendarEvents}
            eventClick={(info) => handleOpen(info.event.extendedProps)}
            height="auto"
          />
        </Paper>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingApt ? 'Edit Appointment' : 'New Appointment'}</DialogTitle>
        <DialogContent><Box sx={{ pt: 1 }}>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Grid container spacing={2}>
            <Grid item xs={12}><TextField fullWidth select label="Patient" value={formData.patient_id} onChange={(e) => setFormData({ ...formData, patient_id: e.target.value })}>{patients.map(p => (<MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>))}</TextField></Grid>
            <Grid item xs={12} sm={6}><TextField fullWidth label="Start Time" type="datetime-local" InputLabelProps={{ shrink: true }} value={formData.start_time} onChange={(e) => setFormData({ ...formData, start_time: e.target.value })} /></Grid>
            <Grid item xs={12} sm={6}><TextField fullWidth label="End Time" type="datetime-local" InputLabelProps={{ shrink: true }} value={formData.end_time} onChange={(e) => setFormData({ ...formData, end_time: e.target.value })} /></Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth select label="Doctor" value={formData.doctor_id} onChange={(e) => setFormData({ ...formData, doctor_id: e.target.value })}>
                {doctors.map(d => (<MenuItem key={d.id} value={d.id}>{d.name}</MenuItem>))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth select label="Status" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                <MenuItem value="scheduled">Scheduled</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
                <MenuItem value="cancelled">Cancelled</MenuItem>
                <MenuItem value="no-show">No Show</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth multiline rows={3} label="Notes" value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} />
            </Grid>
          </Grid>
        </Box></DialogContent>
        <DialogActions><Button onClick={() => setOpen(false)}>Cancel</Button><Button onClick={handleSave} variant="contained">Save</Button></DialogActions>
      </Dialog>
    </Box>
  );
};

export default AppointmentList;
