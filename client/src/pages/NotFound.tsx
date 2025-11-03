import React from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
} from '@mui/material';
import { Home as HomeIcon } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
      <Typography variant="h1" sx={{ fontSize: '8rem', fontWeight: 'bold', color: 'primary.main' }}>
        404
      </Typography>
      <Typography variant="h4" className="telugu-text" sx={{ mb: 2 }}>
        పేజీ దొరకలేదు
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        మీరు వెతుకుతున్న పేజీ అందుబాటులో లేదు.
      </Typography>
      <Button
        variant="contained"
        size="large"
        startIcon={<HomeIcon />}
        component={Link}
        to="/"
        className="telugu-text"
      >
        హోమ్‌కి వెళ్లండి
      </Button>
    </Container>
  );
};

export default NotFound;