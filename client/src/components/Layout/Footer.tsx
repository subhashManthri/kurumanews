import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  Divider,
  Stack,
} from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  YouTube,
  Email,
  Phone,
} from '@mui/icons-material';
import { useLanguage } from '../../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'grey.900',
        color: 'white',
        py: 6,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Logo and Description */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="telugu-text" gutterBottom>
              కురుమ న్యూస్
            </Typography>
            <Typography variant="body2" className="telugu-text" sx={{ mb: 2 }}>
              తెలుగు వారి కోసం విశ్వసనీయ వార్తలు
            </Typography>
            <Stack direction="row" spacing={1}>
              <Link href="#" color="inherit">
                <Facebook />
              </Link>
              <Link href="#" color="inherit">
                <Twitter />
              </Link>
              <Link href="#" color="inherit">
                <Instagram />
              </Link>
              <Link href="#" color="inherit">
                <YouTube />
              </Link>
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="h6" className="telugu-text" gutterBottom>
              లింకులు
            </Typography>
            <Stack spacing={1}>
              <Link href="/" color="inherit" underline="hover">
                {t('nav.home')}
              </Link>
              <Link href="/category/politics" color="inherit" underline="hover">
                {t('nav.politics')}
              </Link>
              <Link href="/category/sports" color="inherit" underline="hover">
                {t('nav.sports')}
              </Link>
              <Link href="/submit" color="inherit" underline="hover">
                {t('nav.submit')}
              </Link>
            </Stack>
          </Grid>

          {/* Categories */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="telugu-text" gutterBottom>
              వర్గాలు
            </Typography>
            <Stack spacing={1}>
              <Link href="/category/breaking" color="inherit" underline="hover">
                {t('category.breaking')}
              </Link>
              <Link href="/category/entertainment" color="inherit" underline="hover">
                {t('category.entertainment')}
              </Link>
              <Link href="/category/business" color="inherit" underline="hover">
                {t('category.business')}
              </Link>
              <Link href="/category/technology" color="inherit" underline="hover">
                {t('category.technology')}
              </Link>
            </Stack>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" className="telugu-text" gutterBottom>
              సంప్రదించండి
            </Typography>
            <Stack spacing={1}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Email fontSize="small" />
                <Typography variant="body2">info@kurumanews.com</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Phone fontSize="small" />
                <Typography variant="body2">+91 9876543210</Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, borderColor: 'grey.700' }} />

        {/* Bottom Footer */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="body2" className="telugu-text">
            {t('footer.copyright')}
          </Typography>
          <Stack direction="row" spacing={3}>
            <Link href="#" color="inherit" underline="hover">
              {t('footer.privacy')}
            </Link>
            <Link href="#" color="inherit" underline="hover">
              {t('footer.terms')}
            </Link>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;