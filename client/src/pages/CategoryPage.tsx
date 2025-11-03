import React from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  Chip,
} from '@mui/material';
import { useParams } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const CategoryPage: React.FC = () => {
  const { category } = useParams();
  const { t } = useLanguage();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography 
          variant="h4" 
          component="h1" 
          className="telugu-text"
          sx={{ 
            fontWeight: 700,
            color: 'primary.main',
            mb: 2
          }}
        >
          {t(`category.${category || 'breaking'}`)}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item}>
            <Paper sx={{ p: 2, height: '300px' }}>
              <Box
                sx={{
                  height: 150,
                  backgroundColor: 'grey.200',
                  mb: 2,
                  borderRadius: 1,
                }}
              />
              <Chip 
                label={t(`category.${category || 'breaking'}`)}
                size="small"
                color="primary"
                sx={{ mb: 1 }}
              />
              <Typography 
                variant="h6" 
                className="telugu-text"
                sx={{ 
                  fontSize: '1rem',
                  fontWeight: 600,
                  mb: 1,
                  lineHeight: 1.3
                }}
              >
                నమూనా వార్త శీర్షిక {item}
              </Typography>
              <Typography 
                variant="body2" 
                color="text.secondary"
                className="telugu-text"
              >
                ఇది ఒక నమూనా వార్త వివరణ. వాస్తవిక వార్తలు డేటాబేస్ నుండి లోడ్ అవుతాయి...
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default CategoryPage;