import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
  IconButton,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Language as LanguageIcon,
  AccountCircle,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';

const Header: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const { user, logout } = useAuth();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'te' ? 'en' : 'te');
  };

  return (
    <AppBar position="fixed" sx={{ zIndex: 1300 }}>
      <Container maxWidth="lg">
        <Toolbar>
          {/* Logo */}
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              flexGrow: 1,
              textDecoration: 'none',
              color: 'inherit',
              fontWeight: 700,
              className: 'telugu-text'
            }}
          >
            కురుమ న్యూస్
          </Typography>

          {/* Navigation Menu for Desktop */}
          <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
            <Button color="inherit" component={Link} to="/category/breaking">
              {t('nav.breaking')}
            </Button>
            <Button color="inherit" component={Link} to="/category/politics">
              {t('nav.politics')}
            </Button>
            <Button color="inherit" component={Link} to="/category/sports">
              {t('nav.sports')}
            </Button>
            <Button color="inherit" component={Link} to="/category/entertainment">
              {t('nav.entertainment')}
            </Button>
            <Button color="inherit" component={Link} to="/submit">
              {t('nav.submit')}
            </Button>
          </Box>

          {/* Language Toggle */}
          <IconButton color="inherit" onClick={toggleLanguage}>
            <LanguageIcon />
          </IconButton>

          {/* User Menu */}
          {user ? (
            <div>
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleMenu}
                color="inherit"
              >
                <AccountCircle />
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                {user.role === 'admin' && (
                  <MenuItem onClick={handleClose} component={Link} to="/admin">
                    {t('admin.dashboard')}
                  </MenuItem>
                )}
                <MenuItem onClick={() => { handleClose(); logout(); }}>
                  Logout
                </MenuItem>
              </Menu>
            </div>
          ) : (
            <Button color="inherit" component={Link} to="/admin/login">
              {t('admin.login')}
            </Button>
          )}

          {/* Mobile Menu */}
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ display: { xs: 'block', md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;