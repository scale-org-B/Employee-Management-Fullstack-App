import { createTheme } from '@mui/material/styles';

const getTheme = (mode = 'light') => createTheme({
  palette: {
    mode,
    primary: {
      main: '#1976d2', // Modern blue
      contrastText: '#fff',
    },
    secondary: {
      main: '#ff9800', // Orange accent
      contrastText: '#fff',
    },
    background: {
      default: mode === 'dark' ? '#181a20' : '#f4f6fb',
      paper: mode === 'dark' ? '#23272f' : '#fff',
    },
    text: {
      primary: mode === 'dark' ? '#fff' : '#222',
      secondary: mode === 'dark' ? '#bdbdbd' : '#555',
    },
    error: {
      main: '#ff5252',
    },
    warning: {
      main: '#ffb300',
    },
    info: {
      main: '#29b6f6',
    },
    success: {
      main: '#43a047',
    },
  },
  typography: {
    fontFamily: "'Poppins', sans-serif",
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
});

export default getTheme;
