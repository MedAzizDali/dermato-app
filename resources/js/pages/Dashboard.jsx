import React, { useState, useEffect } from 'react';
import {
  Grid, Card, CardContent, Typography, Box, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Chip, Alert
} from '@mui/material';
import {
  People as PeopleIcon, CalendarToday as CalendarIcon, EventAvailable as EventIcon, Notifications as NotificationsIcon
} from '@mui/icons-material';
import api from '../services/api';
import dayjs from 'dayjs';

const StatCard = ({ title, value, icon, color }) => (
  <Card>
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: `${color}.light`, color: `${color}.main`, mr: 2, display: 'flex' }}>
          {icon}
        </Box>
        <Box>
          <Typography variant="body2" color="textSecondary">{title}</Typography>
          <Typography variant="h5">{value}</Typography>
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/dashboard').then(res => setData(res.data));
  }, []);

  if (!data) return null;

  return (
    <Box>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <StatCard title="Total Patients" value={data.stats.total_patients} icon={<PeopleIcon />} color="primary" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard title="Appointments Today" value={data.stats.appointments_today} icon={<CalendarIcon />} color="secondary" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard title="Upcoming" value={data.stats.upcoming_appointments} icon={<EventIcon />} color="success" />
        </Grid>
      </Grid>

      {data.stats.appointments_today > 0 && (
        <Alert icon={<NotificationsIcon />} severity="info" sx={{ mb: 4 }}>
          You have {data.stats.appointments_today} appointments scheduled for today.
        </Alert>
      )}

      <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>Today's Appointments</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Time</TableCell><TableCell>Patient</TableCell><TableCell>Status</TableCell><TableCell>Notes</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.today_appointments.length > 0 ? data.today_appointments.map((apt) => (
              <TableRow key={apt.id}>
                <TableCell>{dayjs(apt.start_time).format('HH:mm')}</TableCell>
                <TableCell>{apt.patient.name}</TableCell>
                <TableCell>
                  <Chip label={apt.status} size="small" color={apt.status === 'scheduled' ? 'primary' : 'default'} />
                </TableCell>
                <TableCell>{apt.notes}</TableCell>
              </TableRow>
            )) : (
              <TableRow><TableCell colSpan={4} align="center">No appointments today</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Dashboard;
