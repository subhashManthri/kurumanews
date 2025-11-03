import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Paper,
  Box,
  Card,
  CardContent,
} from '@mui/material';
import {
  Article,
  People,
  Visibility,
  TrendingUp,
} from '@mui/icons-material';

const AdminDashboard: React.FC = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" className="telugu-text" sx={{ mb: 4, fontWeight: 700 }}>
        అడ్మిన్ డాష్‌బోర్డ్
      </Typography>

      <Grid container spacing={3}>
        {/* Stats Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="text.secondary" gutterBottom>
                    Total Articles
                  </Typography>
                  <Typography variant="h4">156</Typography>
                </Box>
                <Article sx={{ fontSize: 40, color: 'primary.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="text.secondary" gutterBottom>
                    Total Users
                  </Typography>
                  <Typography variant="h4">1,234</Typography>
                </Box>
                <People sx={{ fontSize: 40, color: 'success.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="text.secondary" gutterBottom>
                    Page Views
                  </Typography>
                  <Typography variant="h4">45,678</Typography>
                </Box>
                <Visibility sx={{ fontSize: 40, color: 'info.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="text.secondary" gutterBottom>
                    Monthly Growth
                  </Typography>
                  <Typography variant="h4">+12%</Typography>
                </Box>
                <TrendingUp sx={{ fontSize: 40, color: 'warning.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" className="telugu-text" sx={{ mb: 3 }}>
              Recent Articles
            </Typography>
            <Box sx={{ space: 2 }}>
              {[1, 2, 3, 4, 5].map((item) => (
                <Box key={item} sx={{ borderBottom: 1, borderColor: 'divider', py: 2 }}>
                  <Typography variant="subtitle1" className="telugu-text">
                    నమూనా వార్త శీర్షిక {item}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Published 2 hours ago • 1,234 views
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" className="telugu-text" sx={{ mb: 3 }}>
              Quick Actions
            </Typography>
            <Box sx={{ space: 2 }}>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2">Add New Article</Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2">Manage Users</Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2">View Analytics</Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2">Moderate Comments</Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdminDashboard;