import React, { useEffect, useState } from 'react';
import { Box, Typography, Button, CircularProgress, Snackbar, Alert, Link, TextField, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { getAllEmployees } from '../services/employeeService';
import { getAllDepartments } from '../services/departmentService';
import { uploadProfileImage, getProfileImage } from '../services/profileService';
import { useTheme } from '@mui/material/styles';

const Profile = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [employeeCount, setEmployeeCount] = useState(0);
  const [departmentCount, setDepartmentCount] = useState(0);
  const [averageAge, setAverageAge] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [mfaEnabled, setMfaEnabled] = useState(false);
  const [mfaSetupOpen, setMfaSetupOpen] = useState(false);
  const [qrUrl, setQrUrl] = useState('');
  const [mfaSecret, setMfaSecret] = useState('');
  const [mfaCode, setMfaCode] = useState('');
  const [mfaError, setMfaError] = useState('');
  const [mfaSuccess, setMfaSuccess] = useState('');
  const [disableLoading, setDisableLoading] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');

  useEffect(() => {
    const checkLoginStatus = () => {
      const token = localStorage.getItem('token');
      if (token) {
        setIsLoggedIn(true);
      } else {
        setShowSnackbar(true); // Show the snackbar notification
      }
    };

    checkLoginStatus();
  }, [navigate]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const employees = await getAllEmployees();
        const departments = await getAllDepartments();
        setEmployeeCount(employees.length);
        setDepartmentCount(departments.length);

        const totalAge = employees.reduce((sum, emp) => sum + emp.age, 0);
        const avgAge = employees.length ? (totalAge / employees.length).toFixed(1) : 0;
        setAverageAge(avgAge);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
      setLoading(false);
    };

    fetchData();
  }, []);

  useEffect(() => {
    // Fetch MFA status for the user
    const fetchMfaStatus = async () => {
      const username = localStorage.getItem('EMSusername');
      if (!username) return;
      try {
        const res = await fetch(`http://localhost:8080/mfa/status/${username}`);
        if (res.ok) {
          const data = await res.json();
          setMfaEnabled(!!data.mfaEnabled);
        } else {
          setMfaEnabled(false);
        }
      } catch (e) {
        setMfaEnabled(false);
      }
    };
    fetchMfaStatus();
  }, []);

  useEffect(() => {
    // Fetch profile image
    const fetchProfileImage = async () => {
      const username = localStorage.getItem('EMSusername');
      if (!username) return;
      try {
        const img = await getProfileImage(username);
        setProfileImage(img);
      } catch (e) {
        setProfileImage(null);
      }
    };
    fetchProfileImage();
  }, []);

  const handleCloseSnackbar = () => {
    setShowSnackbar(false);
    navigate('/login', { replace: true });
  };

  const handleLoginRedirect = () => {
    navigate('/login');
  };

  const handleOpenMfaSetup = async () => {
    setMfaError('');
    setMfaSuccess('');
    setMfaCode('');
    setQrUrl('');
    setMfaSecret('');
    setMfaSetupOpen(true);
    try {
      const username = localStorage.getItem('EMSusername');
      const res = await fetch('http://localhost:8080/mfa/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username })
      });
      const data = await res.json();
      if (res.ok) {
        setQrUrl(data.qrUrl);
        setMfaSecret(data.secret);
      } else {
        setMfaError(data);
      }
    } catch (e) {
      setMfaError('Failed to start MFA setup.');
    }
  };

  const handleVerifyMfa = async () => {
    setMfaError('');
    setMfaSuccess('');
    try {
      const username = localStorage.getItem('EMSusername');
      const res = await fetch('http://localhost:8080/mfa/enable', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, code: mfaCode })
      });
      const data = await res.text();
      if (res.ok) {
        setMfaSuccess('MFA enabled successfully!');
        setMfaEnabled(true);
        setMfaSetupOpen(false);
      } else {
        setMfaError(data);
      }
    } catch (e) {
      setMfaError('Failed to verify MFA code.');
    }
  };

  const handleDisableMfa = async () => {
    setDisableLoading(true);
    setMfaError('');
    setMfaSuccess('');
    try {
      const username = localStorage.getItem('EMSusername');
      const res = await fetch('http://localhost:8080/mfa/disable', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username })
      });
      if (res.ok) {
        setMfaEnabled(false);
        setMfaSuccess('MFA disabled.');
      } else {
        setMfaError('Failed to disable MFA.');
      }
    } catch (e) {
      setMfaError('Failed to disable MFA.');
    }
    setDisableLoading(false);
  };

  const handleImageChange = async (e) => {
    setUploadError('');
    setUploadSuccess('');
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result;
      setUploading(true);
      try {
        const username = localStorage.getItem('EMSusername');
        await uploadProfileImage(username, base64String);
        setProfileImage(base64String);
        setUploadSuccess('Profile image updated!');
      } catch (err) {
        setUploadError('Failed to upload image.');
      }
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  if (!isLoggedIn) {
    return (
      <>
        <Snackbar open={showSnackbar} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'top', horizontal: 'center' }} sx={{ mt: 9 }}>
          <Alert onClose={handleCloseSnackbar} severity="warning" sx={{ width: '100%' }}>
            You must be logged in to view your profile.{' '}
            <span
              onClick={handleLoginRedirect}
              style={{
                color: '#3f51b5',
                textDecoration: 'underline',
                cursor: 'pointer',
                transition: 'color 0.1s',
              }}
              onMouseEnter={e => (e.target.style.color = '#f57c00')}
              onMouseLeave={e => (e.target.style.color = '#3f51b5')}
            >
              Login
            </span>
          </Alert>
        </Snackbar>
        <div style={{ height: 20 }}></div>
      </>
    );
  }

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          backgroundColor: theme.palette.mode === 'dark' ? '#222' : '#f4f4f4',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  const profileData = {
    username: localStorage.getItem('EMSusername') || 'John Doe',
    employeeCount,
    departmentCount,
    averageAge,
  };

  const avatarUrl = '/OIP.jpg';

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: theme.palette.mode === 'dark'
          ? 'linear-gradient(135deg, #232526 0%, #414345 100%)'
          : 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)',
        p: { xs: 1, sm: 2, md: 4 },
        transition: 'background 0.5s',
      }}
    >
      <Box
        sx={{
          background: theme.palette.mode === 'dark'
            ? 'rgba(40, 44, 52, 0.85)'
            : 'rgba(255, 255, 255, 0.85)',
          color: theme.palette.text.primary,
          borderRadius: 4,
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.18)',
          maxWidth: 420,
          width: '100%',
          px: { xs: 2, sm: 4 },
          py: { xs: 3, sm: 5 },
          mt: { xs: 4, sm: 8 },
          mb: 6,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Box
          sx={{
            width: 140,
            height: 140,
            borderRadius: '50%',
            overflow: 'hidden',
            mb: 2,
            border: `4px solid ${theme.palette.primary.main}`,
            boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
            position: 'relative',
            transition: 'transform 0.2s',
            '&:hover': { transform: 'scale(1.04)' },
          }}
        >
          <img
            src={profileImage || '/OIP.jpg'}
            alt="User Avatar"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <input
            type="file"
            accept="image/*"
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: '100%',
              height: '100%',
              opacity: 0,
              cursor: 'pointer',
            }}
            onChange={handleImageChange}
            title="Upload new profile image"
          />
        </Box>
        {uploading && <Typography sx={{ color: 'primary.main', mb: 1 }}>Uploading...</Typography>}
        {uploadError && <Typography sx={{ color: 'error.main', mb: 1 }}>{uploadError}</Typography>}
        {uploadSuccess && <Typography sx={{ color: 'success.main', mb: 1 }}>{uploadSuccess}</Typography>}

        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, letterSpacing: 1, textAlign: 'center' }}>
          {profileData.username}
        </Typography>
        <Typography variant="subtitle1" sx={{ color: 'text.secondary', mb: 2, textAlign: 'center' }}>
          Welcome to your profile!
        </Typography>

        <Box sx={{ width: '100%', mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body1" sx={{ fontWeight: 500 }}>Total Employees:</Typography>
            <Typography variant="body1">{profileData.employeeCount}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body1" sx={{ fontWeight: 500 }}>Departments:</Typography>
            <Typography variant="body1">{profileData.departmentCount}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body1" sx={{ fontWeight: 500 }}>Average Age:</Typography>
            <Typography variant="body1">{profileData.averageAge}</Typography>
          </Box>
        </Box>

        <Box sx={{ width: '100%', my: 2, borderTop: '1px solid', borderColor: 'divider' }} />

        <Typography variant="body1" sx={{ mt: 1, mb: 2, fontWeight: 500, color: 'primary.main', textAlign: 'center' }}>
          Thank you for using our platform today! 🚀
        </Typography>

        {/* MFA Section */}
        <Box sx={{ mt: 2, width: '100%' }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>Multi-Factor Authentication (MFA)</Typography>
          {mfaEnabled ? (
            <>
              <Typography color="success.main" sx={{ mt: 1 }}>MFA is enabled on your account.</Typography>
              <Button variant="outlined" color="error" sx={{ mt: 2, fontWeight: 600 }} onClick={handleDisableMfa} disabled={disableLoading} fullWidth>
                {disableLoading ? 'Disabling...' : 'Disable MFA'}
              </Button>
            </>
          ) : (
            <>
              <Typography color="warning.main" sx={{ mt: 1 }}>MFA is not enabled.</Typography>
              <Button variant="contained" color="primary" sx={{ mt: 2, fontWeight: 600 }} onClick={handleOpenMfaSetup} fullWidth>
                Setup MFA
              </Button>
            </>
          )}
          {mfaError && <Typography color="error" sx={{ mt: 1 }}>{mfaError}</Typography>}
          {mfaSuccess && <Typography color="success.main" sx={{ mt: 1 }}>{mfaSuccess}</Typography>}
        </Box>

        {/* MFA Setup Dialog */}
        <Dialog open={mfaSetupOpen} onClose={() => setMfaSetupOpen(false)}>
          <DialogTitle>Setup MFA</DialogTitle>
          <DialogContent>
            {qrUrl && (
              <Box sx={{ textAlign: 'center', mb: 2 }}>
                <img src={qrUrl} alt="MFA QR Code" style={{ width: 200, height: 200 }} />
                <Typography variant="body2" sx={{ mt: 1 }}>Scan this QR code with Google Authenticator or a compatible app.</Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>Or enter this secret manually: <b>{mfaSecret}</b></Typography>
              </Box>
            )}
            <TextField
              fullWidth
              label="Enter code from app"
              value={mfaCode}
              onChange={e => setMfaCode(e.target.value)}
              sx={{ marginBottom: '1rem' }}
            />
            {mfaError && <Typography color="error">{mfaError}</Typography>}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setMfaSetupOpen(false)}>Cancel</Button>
            <Button onClick={handleVerifyMfa} variant="contained">Verify & Enable</Button>
          </DialogActions>
        </Dialog>

        <Button variant="contained" color="secondary" sx={{ mt: 4, fontWeight: 600 }} onClick={handleLogout} fullWidth>
          Logout
        </Button>
      </Box>
    </Box>
  );
};

export default Profile;
