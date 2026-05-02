import React, { useState, useEffect } from 'react';
import {
  Box, Button, TextField, Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, IconButton, TablePagination, Typography
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Visibility as ViewIcon, Search as SearchIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const PatientList = () => {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  const fetchPatients = async () => {
    const res = await api.get('/patients', { params: { search, page: page + 1, per_page: rowsPerPage } });
    setPatients(res.data.data);
    setTotal(res.data.meta.total);
  };

  useEffect(() => { fetchPatients(); }, [page, rowsPerPage, search]);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <TextField
          size="small" placeholder="Search patients..." value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{ startAdornment: <SearchIcon sx={{ color: 'action.active', mr: 1 }} /> }}
          sx={{ width: 300 }}
        />
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/patients/create')}>
          Add Patient
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell><TableCell>Phone</TableCell><TableCell>Email</TableCell>
              <TableCell>Date of Birth</TableCell><TableCell>Gender</TableCell><TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {patients.map((patient) => (
              <TableRow key={patient.id}>
                <TableCell>{patient.name}</TableCell><TableCell>{patient.phone}</TableCell>
                <TableCell>{patient.email}</TableCell><TableCell>{patient.dob}</TableCell>
                <TableCell sx={{ textTransform: 'capitalize' }}>{patient.gender}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => navigate(`/patients/${patient.id}`)} color="primary"><ViewIcon /></IconButton>
                  <IconButton onClick={() => navigate(`/patients/${patient.id}/edit`)} color="secondary"><EditIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <TablePagination
          component="div" count={total} page={page} onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage} onRowsPerPageChange={(e) => setRowsPerPage(parseInt(e.target.value, 10))}
        />
      </TableContainer>
    </Box>
  );
};

export default PatientList;
