import React from 'react';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  Chip,
  Avatar,
  Stack,
  IconButton,
} from '@mui/material';
import {
  Share as ShareIcon,
  Favorite as FavoriteIcon,
  Comment as CommentIcon,
  Visibility as ViewIcon,
} from '@mui/icons-material';
import { useParams } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const NewsDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { t } = useLanguage();

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* News Article */}
      <Paper sx={{ p: 4 }}>
        {/* Category and Date */}
        <Box sx={{ mb: 3 }}>
          <Chip 
            label="బ్రేకింగ్ న్యూస్"
            color="error"
            sx={{ mb: 2 }}
          />
          <Typography variant="caption" color="text.secondary">
            నవంబర్ 3, 2025 • 10:30 AM
          </Typography>
        </Box>

        {/* Title */}
        <Typography 
          variant="h4" 
          component="h1" 
          className="telugu-text"
          sx={{ 
            fontWeight: 700,
            mb: 3,
            lineHeight: 1.3
          }}
        >
          నమూనా వార్త శీర్షిక - పూర్తి వివరాలు
        </Typography>

        {/* Featured Image */}
        <Box
          sx={{
            height: 300,
            backgroundColor: 'grey.200',
            mb: 3,
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography color="text.secondary">
            వార్త చిత్రం
          </Typography>
        </Box>

        {/* Author and Stats */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar sx={{ width: 32, height: 32 }}>రా</Avatar>
            <Typography variant="body2" className="telugu-text">
              రిపోర్టర్ పేరు
            </Typography>
          </Box>
          
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <ViewIcon fontSize="small" color="action" />
              <Typography variant="caption">1,234</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <FavoriteIcon fontSize="small" color="action" />
              <Typography variant="caption">56</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <CommentIcon fontSize="small" color="action" />
              <Typography variant="caption">12</Typography>
            </Box>
          </Stack>
        </Box>

        {/* Content */}
        <Typography 
          variant="body1" 
          className="telugu-text"
          sx={{ 
            lineHeight: 1.8,
            mb: 3,
            fontSize: '1.1rem'
          }}
        >
          ఇది ఒక నమూనా వార్త కథనం. వాస్తవిక వార్తల కంటెంట్ ఇక్కడ ప్రదర్శించబడుతుంది. 
          ఈ వార్త కథనంలో పూర్తి వివరాలు, చిత్రాలు, వీడియోలు మరియు న్యూస్‌పేపర్ క్లిప్పింగ్‌లు ఉంటాయి.
        </Typography>

        <Typography 
          variant="body1" 
          className="telugu-text"
          sx={{ 
            lineHeight: 1.8,
            mb: 3,
            fontSize: '1.1rem'
          }}
        >
          కురుమ న్యూస్ వెబ్‌సైట్ తెలుగు భాషలో అత్యాధునిక వార్తల సేవలను అందిస్తుంది. 
          మొబైల్ ఫస్ట్ డిజైన్, సోషల్ మీడియా షేరింగ్, మరియు యూజర్ కామెంట్స్ వంటి ఫీచర్లతో 
          ఈ వెబ్‌సైట్ తయారు చేయబడింది.
        </Typography>

        {/* Social Share Buttons */}
        <Box sx={{ borderTop: 1, borderColor: 'divider', pt: 3 }}>
          <Typography variant="body2" className="telugu-text" sx={{ mb: 2 }}>
            {t('common.share')}:
          </Typography>
          <Stack direction="row" spacing={1}>
            <IconButton color="primary" sx={{ bgcolor: '#1877f2', color: 'white' }}>
              <ShareIcon />
            </IconButton>
            <IconButton color="primary" sx={{ bgcolor: '#1da1f2', color: 'white' }}>
              <ShareIcon />
            </IconButton>
            <IconButton color="primary" sx={{ bgcolor: '#25d366', color: 'white' }}>
              <ShareIcon />
            </IconButton>
            <IconButton color="primary" sx={{ bgcolor: '#e4405f', color: 'white' }}>
              <ShareIcon />
            </IconButton>
          </Stack>
        </Box>
      </Paper>

      {/* Related News */}
      <Box sx={{ mt: 4 }}>
        <Typography 
          variant="h6" 
          className="telugu-text"
          sx={{ mb: 3, fontWeight: 600 }}
        >
          సంబంధిత వార్తలు
        </Typography>
        <Grid container spacing={2}>
          {[1, 2, 3].map((item) => (
            <Grid item xs={12} sm={4} key={item}>
              <Paper sx={{ p: 2 }}>
                <Box
                  sx={{
                    height: 120,
                    backgroundColor: 'grey.200',
                    mb: 2,
                    borderRadius: 1,
                  }}
                />
                <Typography 
                  variant="body2" 
                  className="telugu-text"
                  sx={{ fontWeight: 600 }}
                >
                  సంబంధిత వార్త {item}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};

export default NewsDetailPage;