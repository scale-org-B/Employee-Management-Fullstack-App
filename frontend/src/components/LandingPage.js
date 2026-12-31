import React from 'react';
import { Box, Typography, Button, Container, Grid, Card, CardContent, useMediaQuery } from '@mui/material';
import { Link } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';

const LandingPage = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  // Animation styles for subtle drop-down effect
  const animationStyle = {
    animation: 'dropDown 0.8s ease forwards',
    opacity: 0,
    '@keyframes dropDown': {
      '0%': { transform: 'translateY(-20px)', opacity: 0 },
      '100%': { transform: 'translateY(0)', opacity: 1 },
    },
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: theme.palette.background.default, padding: '2rem 0' }}>
      {/* Main Content Container */}
      <Container maxWidth="lg">
        {/* Welcome Box */}
        <Box
          sx={{
            ...animationStyle,
            textAlign: 'center',
            marginBottom: '3rem',
            padding: '2rem',
            backgroundColor: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
            borderRadius: 2,
            boxShadow: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 600,
              marginBottom: '1rem',
              fontSize: isSmallScreen ? '2rem' : 'clamp(2rem, 5vw, 3rem)',
            }}
          >
            Welcome to Employee Management System
          </Typography>
          <Typography
            variant="h6"
            sx={{
              marginBottom: '2rem',
              fontSize: isSmallScreen ? '1rem' : 'clamp(1rem, 3vw, 1.5rem)',
            }}
          >
            A centralized solution for managing all your employee data efficiently and effectively.
          </Typography>
          <Button
            component={Link}
            to="/dashboard"
            variant="contained"
            sx={{
              backgroundColor: theme.palette.secondary.main,
              color: theme.palette.secondary.contrastText,
              padding: '0.75rem 1.5rem',
              fontSize: '1rem',
              fontWeight: 600,
              '&:hover': {
                backgroundColor: theme.palette.secondary.dark || '#e68900',
              },
            }}
          >
            Go to Dashboard
          </Button>
        </Box>

        {/* Features Section */}
        <Grid container spacing={4} sx={{ marginTop: '2rem' }}>
          <Grid item xs={12} md={4}>
            <Card sx={{ ...animationStyle, boxShadow: 3, borderRadius: 2, height: '100%', backgroundColor: theme.palette.background.paper }}>
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 600, marginBottom: '1rem', color: theme.palette.primary.main }}>
                  Manage Employees
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '1rem' }}>
                  Easily manage your employee records, track details.
                </Typography>
                <Button
                  component={Link}
                  to="/employees"
                  variant="contained"
                  sx={{
                    backgroundColor: theme.palette.primary.main,
                    color: theme.palette.primary.contrastText,
                    '&:hover': {
                      backgroundColor: theme.palette.primary.dark || '#333f91',
                    },
                  }}
                >
                  View Employees
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ ...animationStyle, boxShadow: 3, borderRadius: 2, height: '100%', backgroundColor: theme.palette.background.paper }}>
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 600, marginBottom: '1rem', color: theme.palette.primary.main }}>
                  Track Departments
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '1rem' }}>
                  Organize your company’s structure with detailed information.
                </Typography>
                <Button
                  component={Link}
                  to="/departments"
                  variant="contained"
                  sx={{
                    backgroundColor: theme.palette.primary.main,
                    color: theme.palette.primary.contrastText,
                    '&:hover': {
                      backgroundColor: theme.palette.primary.dark || '#333f91',
                    },
                  }}
                >
                  View Departments
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card sx={{ ...animationStyle, boxShadow: 3, borderRadius: 2, height: '100%', backgroundColor: theme.palette.background.paper }}>
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 600, marginBottom: '1rem', color: theme.palette.primary.main }}>
                  Analyze Growth
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '1rem' }}>
                  Use our comprehensive dashboard to analyze employee growth .
                </Typography>
                <Button
                  component={Link}
                  to="/dashboard"
                  variant="contained"
                  sx={{
                    backgroundColor: theme.palette.primary.main,
                    color: theme.palette.primary.contrastText,
                    '&:hover': {
                      backgroundColor: theme.palette.primary.dark || '#333f91',
                    },
                  }}
                >
                  Go to Dashboard
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Additional Information Section */}
        <Box
          sx={{
            ...animationStyle,
            marginTop: '4rem',
            padding: '2rem',
            textAlign: 'center',
            backgroundColor: theme.palette.background.paper,
            borderRadius: 2,
            boxShadow: 3,
          }}
        >
          <Typography variant="h5" sx={{ marginBottom: '1rem', fontWeight: 600, color: theme.palette.primary.main }}>
            Why Choose Our System?
          </Typography>
          <Typography variant="body1" sx={{ maxWidth: '800px', margin: '0 auto' }}>
            Our Employee Management System is designed to simplify HR processes, streamline department management, and provide valuable insights into your
            workforce. Start using it today and experience the difference!
          </Typography>
        </Box>

      </Container>
    </Box>
  );
};

export default LandingPage;
