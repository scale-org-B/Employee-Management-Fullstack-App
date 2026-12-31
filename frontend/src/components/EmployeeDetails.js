import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, Typography, Box, Button, CircularProgress, Alert } from '@mui/material';
import { getAllEmployees } from '../services/employeeService';

const EmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEmployee = async () => {
      setLoading(true);
      try {
        const employees = await getAllEmployees();
        const found = employees.find(e => String(e.id) === String(id));
        if (found) setEmployee(found);
        else setError('Employee not found.');
      } catch (err) {
        setError('Failed to fetch employee details.');
      }
      setLoading(false);
    };
    fetchEmployee();
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <Card sx={{ minWidth: 350, maxWidth: 500, p: 2 }}>
        <CardContent>
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>Employee Details</Typography>
          <Typography variant="body1"><strong>First Name:</strong> {employee.firstName}</Typography>
          <Typography variant="body1"><strong>Last Name:</strong> {employee.lastName}</Typography>
          <Typography variant="body1"><strong>Email:</strong> {employee.email}</Typography>
          <Typography variant="body1"><strong>Age:</strong> {employee.age}</Typography>
          <Typography variant="body1"><strong>Department:</strong> {employee.department?.name || employee.department?.id || 'N/A'}</Typography>
          <Button variant="outlined" sx={{ mt: 3 }} onClick={() => navigate(-1)}>Back</Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default EmployeeDetails; 