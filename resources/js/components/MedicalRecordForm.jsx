import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, Grid, Typography, Alert, Box
} from '@mui/material';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const MedicalRecordForm = ({ open, onClose, patientId, appointmentId, onSave }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    diagnosis: '', treatment: '', prescription: '',
    patient_id: patientId, doctor_id: user?.id || '', appointment_id: appointmentId || ''
  });
  const [images, setImages] = useState([]);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setImages(e.target.files);
  };

  const handleSubmit = async () => {
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    for (let i = 0; i < images.length; i++) {
      data.append('images[]', images[i]);
    }

    try {
      await api.post('/medical-records', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      onSave();
      onClose();
    } catch (err) {
      setError('Error saving record.');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Add Medical Record</DialogTitle>
      <DialogContent><Box sx={{ pt: 1 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Grid container spacing={2}>
          <Grid item xs={12}><TextField fullWidth multiline rows={2} label="Diagnosis" value={formData.diagnosis} onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })} required /></Grid>
          <Grid item xs={12}><TextField fullWidth multiline rows={2} label="Treatment" value={formData.treatment} onChange={(e) => setFormData({ ...formData, treatment: e.target.value })} /></Grid>
          <Grid item xs={12}><TextField fullWidth multiline rows={2} label="Prescription" value={formData.prescription} onChange={(e) => setFormData({ ...formData, prescription: e.target.value })} /></Grid>
          <Grid item xs={12}>
            <Typography variant="body2" gutterBottom>Attachments (Dermatology Images)</Typography>
            <input type="file" multiple onChange={handleFileChange} accept="image/*" />
          </Grid>
        </Grid>
      </Box></DialogContent>
      <DialogActions><Button onClick={onClose}>Cancel</Button><Button variant="contained" onClick={handleSubmit}>Save Record</Button></DialogActions>
    </Dialog>
  );
};

export default MedicalRecordForm;
