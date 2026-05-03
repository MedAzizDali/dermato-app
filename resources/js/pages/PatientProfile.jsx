import React, { useState, useEffect } from 'react';
import {
  Box, Card, CardContent, Grid, Typography, Divider, Button, Avatar, List,
  ListItem, ListItemText, Paper, Tabs, Tab
} from '@mui/material';
import {
  Edit as EditIcon,
  CalendarMonth as CalendarIcon,
  Assignment as RecordsIcon,
  Add as AddIcon,
  Print as PrintIcon
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import dayjs from 'dayjs';
import MedicalRecordForm from '../components/MedicalRecordForm';

const PatientProfile = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [tab, setTab] = useState(0);
  const [recordModal, setRecordModal] = useState(false);
  const navigate = useNavigate();

  const fetchPatient = () => {
    api.get(`/patients/${id}`).then(res => setPatient(res.data.data));
  };

  useEffect(() => {
    fetchPatient();
  }, [id]);

  if (!patient) return null;

  return (
    <Box>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Avatar sx={{ width: 100, height: 100, mx: 'auto', mb: 2, bgcolor: 'secondary.main', fontSize: '2rem' }}>
                {patient.name.charAt(0)}
              </Avatar>
              <Typography variant="h5" gutterBottom>{patient.name}</Typography>
              <Typography color="textSecondary" gutterBottom>{patient.phone}</Typography>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ textAlign: 'left' }}>
                <Typography variant="subtitle2">Date of Birth</Typography>
                <Typography variant="body2" gutterBottom>{dayjs(patient.dob).format('MMM D, YYYY')}</Typography>
                <Typography variant="subtitle2" sx={{ mt: 1 }}>Gender</Typography>
                <Typography variant="body2" gutterBottom sx={{ textTransform: 'capitalize' }}>{patient.gender}</Typography>
              </Box>
              <Button variant="outlined" fullWidth startIcon={<EditIcon />} sx={{ mt: 2 }} onClick={() => navigate(`/patients/${id}/edit`)}>
                Edit Profile
              </Button>
              <Button variant="outlined" fullWidth startIcon={<PrintIcon />} sx={{ mt: 1 }} onClick={() => window.print()}>
                Print Profile
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{ mb: 3 }}><Tabs value={tab} onChange={(e, v) => setTab(v)}>
            <Tab icon={<RecordsIcon />} iconPosition="start" label="Medical History" />
            <Tab icon={<CalendarIcon />} iconPosition="start" label="Appointments" />
          </Tabs></Paper>

          {tab === 0 && (
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={<AddIcon />}
                  onClick={() => setRecordModal(true)}
                >
                  Add Record
                </Button>
              </Box>
              {patient.medical_records?.map((record) => (
                <Card key={record.id} sx={{ mb: 2 }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="subtitle1" fontWeight="bold">Visit on {dayjs(record.created_at).format('MMM D, YYYY')}</Typography>
                      <Typography variant="body2" color="textSecondary">Dr. {record.doctor.name}</Typography>
                    </Box>
                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <Typography variant="body2" color="textSecondary">Diagnosis:</Typography>
                        <Typography variant="body1">{record.diagnosis}</Typography>
                      </Grid>
                      {record.treatment && (
                        <Grid item xs={12} sm={6}>
                          <Typography variant="body2" color="textSecondary">Treatment:</Typography>
                          <Typography variant="body1">{record.treatment}</Typography>
                        </Grid>
                      )}
                      {record.prescription && (
                        <Grid item xs={12} sm={6}>
                          <Typography variant="body2" color="textSecondary">Prescription:</Typography>
                          <Typography variant="body1">{record.prescription}</Typography>
                        </Grid>
                      )}
                    </Grid>
                    {record.images?.length > 0 && (
                      <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
                        {record.images.map((img, i) => (
                          <Box
                            key={i}
                            component="img"
                            src={img}
                            onClick={() => window.open(img, '_blank')}
                            sx={{
                              width: 120,
                              height: 120,
                              objectFit: 'cover',
                              borderRadius: 1,
                              cursor: 'pointer',
                              '&:hover': { opacity: 0.8 }
                            }}
                          />
                        ))}
                      </Box>
                    )}
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}

          {tab === 1 && (
            <Box>
              <List>
                {patient.appointments?.map((apt) => (
                  <Paper key={apt.id} sx={{ mb: 2, p: 2 }}>
                    <Typography variant="subtitle1">{dayjs(apt.start_time).format('MMM D, YYYY - HH:mm')}</Typography>
                    <Typography variant="body2" color="textSecondary">With Dr. {apt.doctor.name} - <strong>{apt.status}</strong></Typography>
                  </Paper>
                ))}
              </List>
            </Box>
          )}
        </Grid>
      </Grid>
      <MedicalRecordForm
        open={recordModal}
        onClose={() => setRecordModal(false)}
        patientId={id}
        onSave={fetchPatient}
      />
    </Box>
  );
};

export default PatientProfile;
