import React, { useState, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Container } from '@mui/material';
import Dashboard from './components/Dashboard';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import DepartmentList from './components/DepartmentList';
import DepartmentForm from './components/DepartmentForm';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Profile from './components/Profile';
import Footer from './components/Footer';
import Login from './components/Login';
import Register from './components/Register';
import ResetPassword from './components/ResetPassword';
import VerifyUsername from './components/VerifyUsername';
import NotFoundPage from './components/NotFoundPage';
import LogViewer from './components/LogViewer';
import EmployeeDetails from './components/EmployeeDetails';
import { ThemeProvider } from '@mui/material/styles';
import getTheme from './theme';

const isAuthenticated = () => !!localStorage.getItem('token');

const PrivateRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  return !isAuthenticated() ? children : <Navigate to="/" replace />;
};

const App = () => {
  const [themeMode, setThemeMode] = useState(() => localStorage.getItem('themeMode') || 'light');
  const theme = useMemo(() => getTheme(themeMode), [themeMode]);

  // Persist theme mode
  const handleThemeToggle = () => {
    setThemeMode(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('themeMode', next);
      return next;
    });
  };

  return (
    <ThemeProvider theme={theme}>
      <Router>
        <Navbar themeMode={themeMode} onToggleTheme={handleThemeToggle} />
        <Container maxWidth="lg" style={{ marginTop: '2rem' }}>
          <Routes>
            <Route path="/" element={<PrivateRoute><LandingPage /></PrivateRoute>} />
            <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/employees" element={<EmployeeList />} />
            <Route path="/add-employee" element={<EmployeeForm />} />
            <Route path="/edit-employee/:id" element={<EmployeeForm />} />
            <Route path="/departments" element={<DepartmentList />} />
            <Route path="/add-department" element={<DepartmentForm />} />
            <Route path="/edit-department/:id" element={<DepartmentForm />} />
            <Route path="/verify-username" element={<PublicRoute><VerifyUsername /></PublicRoute>} />
            <Route path="/reset-password" element={<PublicRoute><ResetPassword /></PublicRoute>} />
            <Route path="/profile" element={<PrivateRoute><Profile themeMode={themeMode} /></PrivateRoute>} />
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
            <Route path="/logs" element={<PrivateRoute><LogViewer themeMode={themeMode} /></PrivateRoute>} />
            <Route path="/employee/:id" element={<PrivateRoute><EmployeeDetails /></PrivateRoute>} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Container>
        <Footer themeMode={themeMode} />
      </Router>
    </ThemeProvider>
  );
};

export default App;
