import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  IconButton,
  Stack,
} from '@mui/material';
import {
  Visibility as ViewIcon,
  Share as ShareIcon,
  AccessTime as TimeIcon,
  Favorite as FavoriteIcon,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import moment from 'moment';
import { useLanguage } from '../contexts/LanguageContext';

interface NewsArticle {
  _id: string;
  title: string;
  titleEnglish?: string;
  summary: string;
  category: string;
  author: {
    name: string;
    avatar?: string;
  };
  media: {
    images: Array<{
      url: string;
      thumbnail?: string;
      alt?: string;
    }>;
  };
  views: number;
  likes: any[];
  shares: {
    total: number;
  };
  publishedAt: string;
  seo: {
    slug?: string;
  };
}

interface NewsCardProps {
  article: NewsArticle;
  variant?: 'default' | 'featured' | 'compact';
}

const NewsCard: React.FC<NewsCardProps> = ({ article, variant = 'default' }) => {
  const { t, language } = useLanguage();

  const getImageUrl = () => {
    if (article.media.images && article.media.images.length > 0) {
      return article.media.images[0].thumbnail || article.media.images[0].url;
    }
    return '/placeholder-news-image.jpg';
  };

  const getTitle = () => {
    if (language === 'en' && article.titleEnglish) {
      return article.titleEnglish;
    }
    return article.title;
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      breaking: '#f44336',
      politics: '#2196f3',
      sports: '#4caf50',
      entertainment: '#ff9800',
      business: '#9c27b0',
      technology: '#00bcd4',
      health: '#8bc34a',
      education: '#795548',
    };
    return colors[category] || '#757575';
  };

  const linkTo = article.seo.slug 
    ? `/news/${article.seo.slug}` 
    : `/news/${article._id}`;

  if (variant === 'compact') {
    return (
      <Card 
        sx={{ 
          display: 'flex', 
          mb: 2, 
          cursor: 'pointer',
          '&:hover': {
            boxShadow: 4,
          }
        }}
        component={Link}
        to={linkTo}
        style={{ textDecoration: 'none' }}
      >
        <CardMedia
          component="img"
          sx={{ width: 120, height: 80 }}
          image={getImageUrl()}
          alt={article.title}
        />
        <CardContent sx={{ flex: 1, p: 2, '&:last-child': { pb: 2 } }}>
          <Typography
            variant="body2"
            component="h3"
            className="telugu-text"
            sx={{
              fontWeight: 600,
              lineHeight: 1.3,
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {getTitle()}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
            <TimeIcon sx={{ fontSize: 14, mr: 0.5, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              {moment(article.publishedAt).fromNow()}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card 
      sx={{ 
        height: variant === 'featured' ? 'auto' : 380,
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        '&:hover': {
          boxShadow: 6,
          transform: 'translateY(-2px)',
        },
        transition: 'all 0.3s ease-in-out',
      }}
      component={Link}
      to={linkTo}
      style={{ textDecoration: 'none' }}
    >
      <CardMedia
        component="img"
        height={variant === 'featured' ? 250 : 180}
        image={getImageUrl()}
        alt={article.title}
        sx={{ objectFit: 'cover' }}
      />
      
      <CardContent sx={{ flex: 1, p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Chip
            label={t(`category.${article.category}`)}
            size="small"
            sx={{
              backgroundColor: getCategoryColor(article.category),
              color: 'white',
              fontWeight: 500,
              fontSize: '0.75rem',
            }}
          />
          <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center' }}>
            <TimeIcon sx={{ fontSize: 14, mr: 0.5, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary">
              {moment(article.publishedAt).fromNow()}
            </Typography>
          </Box>
        </Box>

        <Typography
          variant={variant === 'featured' ? 'h6' : 'subtitle1'}
          component="h3"
          className="telugu-text"
          sx={{
            fontWeight: 600,
            lineHeight: 1.3,
            mb: 1,
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: variant === 'featured' ? 3 : 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {getTitle()}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          className="telugu-text"
          sx={{
            overflow: 'hidden',
            display: '-webkit-box',
            WebkitLineClamp: variant === 'featured' ? 3 : 2,
            WebkitBoxOrient: 'vertical',
            mb: 2,
          }}
        >
          {article.summary}
        </Typography>

        <Box sx={{ mt: 'auto' }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <ViewIcon sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                {article.views.toLocaleString()}
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <FavoriteIcon sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                {article.likes.length}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <ShareIcon sx={{ fontSize: 16, mr: 0.5, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                {article.shares.total}
              </Typography>
            </Box>
          </Stack>
        </Box>
      </CardContent>
    </Card>
  );
};

export default NewsCard;