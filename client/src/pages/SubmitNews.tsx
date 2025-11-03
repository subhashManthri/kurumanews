import React from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  TextField,
  Button,
  Grid,
} from '@mui/material';
import { CloudUpload } from '@mui/icons-material';
import { useLanguage } from '../contexts/LanguageContext';

const SubmitNews: React.FC = () => {
  const { t } = useLanguage();

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography 
          variant="h4" 
          component="h1" 
          className="telugu-text"
          sx={{ 
            fontWeight: 700,
            mb: 1,
            textAlign: 'center'
          }}
        >
          {t('submit.title')}
        </Typography>
        
        <Typography 
          variant="body1" 
          className="telugu-text"
          sx={{ 
            mb: 4,
            textAlign: 'center',
            color: 'text.secondary'
          }}
        >
          {t('submit.description')}
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label={t('submit.news_title')}
              variant="outlined"
              className="telugu-text"
            />
          </Grid>
          
          <Grid item xs={12}>
            <TextField
              fullWidth
              label={t('submit.news_content')}
              variant="outlined"
              multiline
              rows={6}
              className="telugu-text"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label={t('submit.your_name')}
              variant="outlined"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label={t('submit.your_email')}
              type="email"
              variant="outlined"
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label={t('submit.your_phone')}
              variant="outlined"
            />
          </Grid>

          <Grid item xs={12}>
            <Box
              sx={{
                border: 2,
                borderColor: 'grey.300',
                borderStyle: 'dashed',
                borderRadius: 2,
                p: 3,
                textAlign: 'center',
                cursor: 'pointer',
                '&:hover': {
                  borderColor: 'primary.main',
                  backgroundColor: 'action.hover',
                }
              }}
            >
              <CloudUpload sx={{ fontSize: 48, color: 'grey.400', mb: 2 }} />
              <Typography className="telugu-text">
                {t('submit.add_media')}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Button
              variant="contained"
              size="large"
              fullWidth
              sx={{ py: 1.5 }}
              className="telugu-text"
            >
              {t('submit.submit_news')}
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default SubmitNews;