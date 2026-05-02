import React, { useState, useEffect } from 'react';
import { Box, Card, CardContent, TextField, Button, Typography, Grid, MenuItem, Alert } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const PatientForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({ name: '', phone: '', email: '', dob: '', gender: 'male', notes: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      api.get(`/patients/${id}`).then(res => setFormData({
        name: res.data.data.name, phone: res.data.data.phone, email: res.data.data.email || '',
        dob: res.data.data.dob, gender: res.data.data.gender, notes: res.data.data.notes || ''
      }));
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) await api.put(`/patients/${id}`, formData);
      else await api.post('/patients', formData);
      navigate('/patients');
    } catch (err) { setError('Error saving patient.'); }
  };

  return (
    <Box maxWidth={800} mx="auto">
      <Typography variant="h5" gutterBottom>{isEdit ? 'Edit Patient' : 'Add New Patient'}</Typography>
      <Card><CardContent sx={{ p: 4 }}>
        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
        <form onSubmit={handleSubmit}><Grid container spacing={3}>
          <Grid item xs={12} sm={6}><TextField fullWidth label="Full Name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} /></Grid>
          <Grid item xs={12} sm={6}><TextField fullWidth label="Phone Number" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} /></Grid>
          <Grid item xs={12} sm={6}><TextField fullWidth label="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} /></Grid>
          <Grid item xs={12} sm={6}><TextField fullWidth label="Date of Birth" type="date" required InputLabelProps={{ shrink: true }} value={formData.dob} onChange={(e) => setFormData({ ...formData, dob: e.target.value })} /></Grid>
          <Grid item xs={12} sm={6}><TextField fullWidth select label="Gender" required value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })}><MenuItem value="male">Male</MenuItem><MenuItem value="female">Female</MenuItem><MenuItem value="other">Other</MenuItem></TextField></Grid>
          <Grid item xs={12}><TextField fullWidth multiline rows={4} label="Notes" value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} /></Grid>
          <Grid item xs={12} sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}><Button variant="outlined" onClick={() => navigate('/patients')}>Cancel</Button><Button variant="contained" type="submit">Save</Button></Grid>
        </Grid></form>
      </CardContent></Card>
    </Box>
  );
};

export default PatientForm;
