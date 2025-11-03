import React from 'react';
import {
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Box,
  Stack,
} from '@mui/material';
import { Login as LoginIcon } from '@mui/icons-material';

const AdminLogin: React.FC = () => {
  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper sx={{ p: 4 }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <LoginIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
          <Typography variant="h4" className="telugu-text">
            అడ్మిన్ లాగిన్
          </Typography>
        </Box>

        <Stack spacing={3}>
          <TextField
            fullWidth
            label="Email"
            type="email"
            variant="outlined"
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            variant="outlined"
          />
          <Button
            variant="contained"
            size="large"
            fullWidth
            sx={{ py: 1.5 }}
          >
            Login
          </Button>
        </Stack>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Or login with social media
          </Typography>
          <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 2 }}>
            <Button variant="outlined" color="primary">
              Google
            </Button>
            <Button variant="outlined" color="primary">
              Facebook
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Container>
  );
};

export default AdminLogin;