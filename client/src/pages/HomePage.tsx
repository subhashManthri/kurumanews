import React from 'react';
import { 
  Box, 
  Container, 
  Grid, 
  Typography, 
  Card, 
  CardContent, 
  CardMedia,
  Chip,
  Stack,
  Button,
  Divider
} from '@mui/material';
import { 
  Visibility as ViewIcon,
  Share as ShareIcon,
  AccessTime as TimeIcon,
  TrendingUp as TrendingIcon
} from '@mui/icons-material';
import { useQuery } from 'react-query';
import axios from 'axios';
import { useLanguage } from '../contexts/LanguageContext';
import NewsCard from '../components/NewsCard';
import CategoryTabs from '../components/CategoryTabs';
import BreakingNews from '../components/BreakingNews';
import TrendingNews from '../components/TrendingNews';
import SocialShare from '../components/SocialShare';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const HomePage: React.FC = () => {
  const { t, language } = useLanguage();

  // Fetch latest news
  const { data: newsData, isLoading } = useQuery(
    ['news', 'latest'],
    () => axios.get(`${API_BASE_URL}/news?limit=12`).then(res => res.data),
    {
      refetchInterval: 60000, // Refetch every minute
    }
  );

  // Fetch breaking news
  const { data: breakingNews } = useQuery(
    ['news', 'breaking'],
    () => axios.get(`${API_BASE_URL}/news?category=breaking&limit=5`).then(res => res.data),
    {
      refetchInterval: 30000, // Refetch every 30 seconds
    }
  );

  // Fetch trending news
  const { data: trendingNews } = useQuery(
    ['news', 'trending'],
    () => axios.get(`${API_BASE_URL}/news/trending/articles`).then(res => res.data),
    {
      refetchInterval: 300000, // Refetch every 5 minutes
    }
  );

  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <Typography variant="h6" className="telugu-text">
            {t('common.loading')}
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh' }}>
      {/* Breaking News Section */}
      {breakingNews?.news?.length > 0 && (
        <BreakingNews news={breakingNews.news} />
      )}

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          {/* Main Content */}
          <Grid item xs={12} md={8}>
            {/* Latest News Header */}
            <Box sx={{ mb: 3 }}>
              <Typography 
                variant="h4" 
                component="h1" 
                className="telugu-text"
                sx={{ 
                  fontWeight: 700,
                  color: 'primary.main',
                  mb: 1,
                  borderBottom: 3,
                  borderColor: 'primary.main',
                  pb: 1,
                  display: 'inline-block'
                }}
              >
                {t('home.latest_news')}
              </Typography>
            </Box>

            {/* Category Tabs */}
            <CategoryTabs />

            {/* News Grid */}
            <Grid container spacing={3} sx={{ mt: 2 }}>
              {newsData?.news?.map((article: any, index: number) => (
                <Grid item xs={12} sm={6} key={article._id}>
                  <NewsCard 
                    article={article}
                    variant={index === 0 ? 'featured' : 'default'}
                  />
                </Grid>
              ))}
            </Grid>

            {/* Load More Button */}
            <Box sx={{ textAlign: 'center', mt: 4 }}>
              <Button 
                variant="contained" 
                size="large"
                sx={{ px: 4, py: 1.5 }}
              >
                {t('common.load_more') || 'Load More'}
              </Button>
            </Box>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            {/* Trending News */}
            {trendingNews?.news?.length > 0 && (
              <Card sx={{ mb: 3 }}>
                <CardContent>
                  <Typography 
                    variant="h6" 
                    component="h2"
                    className="telugu-text"
                    sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      mb: 2,
                      color: 'primary.main',
                      fontWeight: 600
                    }}
                  >
                    <TrendingIcon sx={{ mr: 1 }} />
                    {t('home.trending')}
                  </Typography>
                  <TrendingNews news={trendingNews.news} />
                </CardContent>
              </Card>
            )}

            {/* Categories Quick Access */}
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography 
                  variant="h6" 
                  component="h2"
                  className="telugu-text"
                  sx={{ mb: 2, color: 'primary.main', fontWeight: 600 }}
                >
                  {t('home.categories')}
                </Typography>
                <Stack spacing={1}>
                  {[
                    'politics', 'sports', 'entertainment', 'business',
                    'technology', 'health', 'education', 'local'
                  ].map((category) => (
                    <Button
                      key={category}
                      variant="outlined"
                      size="small"
                      href={`/category/${category}`}
                      sx={{ 
                        justifyContent: 'flex-start',
                        textTransform: 'none',
                        className: 'telugu-text'
                      }}
                    >
                      {t(`category.${category}`)}
                    </Button>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            {/* Submit News CTA */}
            <Card sx={{ backgroundColor: 'secondary.main', color: 'white' }}>
              <CardContent>
                <Typography 
                  variant="h6" 
                  component="h2"
                  className="telugu-text"
                  sx={{ mb: 1, fontWeight: 600 }}
                >
                  {t('submit.title')}
                </Typography>
                <Typography 
                  variant="body2" 
                  className="telugu-text"
                  sx={{ mb: 2, opacity: 0.9 }}
                >
                  {t('submit.description')}
                </Typography>
                <Button 
                  variant="contained"
                  color="primary"
                  fullWidth
                  href="/submit"
                  className="telugu-text"
                >
                  {t('submit.submit_news')}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default HomePage;