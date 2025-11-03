import React from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
} from '@mui/material';
import { Error } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const AuthError: React.FC = () => {
  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Error sx={{ fontSize: 64, color: 'error.main', mb: 2 }} />
        <Typography variant="h5" sx={{ mb: 2 }}>
          Login Failed
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          There was an error during the login process. Please try again.
        </Typography>
        <Button variant="contained" component={Link} to="/admin/login">
          Try Again
        </Button>
      </Paper>
    </Container>
  );
};

export default AuthError;