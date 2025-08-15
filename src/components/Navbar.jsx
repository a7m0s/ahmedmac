import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box,
  Menu,
  MenuItem,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  useTheme,
  useMediaQuery,
  Container,
  InputBase,
  alpha,
  Avatar,
} from '@mui/material';
import {
  Menu as MenuIcon,
  ShoppingCart,
  Search,
  Language,
  Person,
  Home,
  Store,
  Info,
  ContactSupport,
  Close,
  Favorite,
  History,
  Logout,
  AccountCircle,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useStore } from '../store/store';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import AuthModal from './AuthModal';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const location = useLocation();
  const navigate = useNavigate();
  
  const {
    cart,
    cartTotal,
    isCartOpen,
    toggleCart,
    language,
    setLanguage,
    searchQuery,
    setSearchQuery,
    isSearchOpen,
    toggleSearch,
    user,
    isAuthenticated,
    logout,
    wishlist,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [languageMenuAnchor, setLanguageMenuAnchor] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [userMenuAnchor, setUserMenuAnchor] = useState(null);

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    i18n.changeLanguage(newLanguage);
    setLanguageMenuAnchor(null);
    toast.success(newLanguage === 'ar' ? 'تم تغيير اللغة إلى العربية' : 'Language changed to English');
  };

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleCartClick = () => {
    navigate('/cart');
  };

  const handleLogout = () => {
    logout();
    setUserMenuAnchor(null);
    toast.success(t('logoutSuccess'));
  };

  const handleAuthClick = () => {
    setAuthModalOpen(true);
  };

  const navigationItems = [
    { text: t('home'), path: '/', icon: <Home /> },
    { text: t('products'), path: '/products', icon: <Store /> },
    { text: t('about'), path: '/about', icon: <Info /> },
    { text: t('contact'), path: '/contact', icon: <ContactSupport /> },
  ];

  const isActive = (path) => location.pathname === path;

  const NavbarContent = () => (
    <Container maxWidth="xl">
      <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              textDecoration: 'none',
              color: 'inherit',
              fontWeight: 700,
              fontSize: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            🥛 {language === 'ar' ? 'ألبان مصر' : 'Egypt Dairy'}
          </Typography>
        </Box>

        {/* Desktop Navigation */}
        {!isMobile && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {navigationItems.map((item) => (
              <Button
                key={item.text}
                component={Link}
                to={item.path}
                sx={{
                  color: isActive(item.path) ? 'primary.main' : 'inherit',
                  fontWeight: isActive(item.path) ? 600 : 400,
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.1),
                  },
                }}
              >
                {item.text}
              </Button>
            ))}
          </Box>
        )}

        {/* Right side actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Search */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <IconButton
              onClick={toggleSearch}
              sx={{ 
                color: 'inherit',
                backgroundColor: 'rgba(0, 0, 0, 0.05)',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.1)',
                },
              }}
            >
              <Search />
            </IconButton>
          </motion.div>

          {/* Language Selector */}
          <IconButton
            onClick={(e) => setLanguageMenuAnchor(e.currentTarget)}
            sx={{ color: 'inherit' }}
          >
            <Language />
          </IconButton>

          {/* Wishlist */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <IconButton
              onClick={() => navigate('/wishlist')}
              sx={{ 
                color: 'inherit',
                backgroundColor: 'rgba(0, 0, 0, 0.05)',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.1)',
                },
              }}
            >
              <Badge badgeContent={wishlist.length} color="secondary">
                <Favorite />
              </Badge>
            </IconButton>
          </motion.div>

          {/* Cart */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <IconButton
              onClick={handleCartClick}
              sx={{ 
                color: 'inherit',
                backgroundColor: 'rgba(0, 0, 0, 0.05)',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.1)',
                },
              }}
            >
              <Badge badgeContent={cartItemCount} color="secondary">
                <ShoppingCart />
              </Badge>
            </IconButton>
          </motion.div>

          {/* User Menu */}
          {isAuthenticated ? (
            <IconButton
              onClick={(e) => setUserMenuAnchor(e.currentTarget)}
              sx={{ color: 'inherit' }}
            >
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                {user?.name?.charAt(0) || <AccountCircle />}
              </Avatar>
            </IconButton>
          ) : (
            <Button
              variant="outlined"
              startIcon={<Person />}
              onClick={handleAuthClick}
              size="small"
            >
              {t('login')}
            </Button>
          )}

          {/* Mobile Menu Button */}
          {isMobile && (
            <IconButton
              onClick={handleMobileMenuToggle}
              sx={{ color: 'inherit' }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Box>
      </Toolbar>
    </Container>
  );

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          color: 'text.primary',
          borderBottom: `1px solid ${theme.palette.divider}`,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        }}
      >
        <NavbarContent />
      </AppBar>

      {/* Language Menu */}
      <Menu
        anchorEl={languageMenuAnchor}
        open={Boolean(languageMenuAnchor)}
        onClose={() => setLanguageMenuAnchor(null)}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <MenuItem
          onClick={() => handleLanguageChange('en')}
          selected={language === 'en'}
        >
          🇺🇸 English
        </MenuItem>
        <MenuItem
          onClick={() => handleLanguageChange('ar')}
          selected={language === 'ar'}
        >
          🇪🇬 العربية
        </MenuItem>
      </Menu>

      {/* User Menu */}
      <Menu
        anchorEl={userMenuAnchor}
        open={Boolean(userMenuAnchor)}
        onClose={() => setUserMenuAnchor(null)}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <MenuItem onClick={() => { navigate('/wishlist'); setUserMenuAnchor(null); }}>
          <ListItemIcon>
            <Favorite fontSize="small" />
          </ListItemIcon>
          {t('wishlist')} ({wishlist.length})
        </MenuItem>
        <MenuItem onClick={() => { navigate('/orders'); setUserMenuAnchor(null); }}>
          <ListItemIcon>
            <History fontSize="small" />
          </ListItemIcon>
          {t('orderHistory')}
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          {t('logout')}
        </MenuItem>
      </Menu>

      {/* Mobile Drawer */}
      <Drawer
        anchor={language === 'ar' ? 'right' : 'left'}
        open={mobileMenuOpen}
        onClose={handleMobileMenuToggle}
        sx={{
          '& .MuiDrawer-paper': {
            width: 280,
            boxSizing: 'border-box',
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {t('menu')}
          </Typography>
          <IconButton onClick={handleMobileMenuToggle}>
            <Close />
          </IconButton>
        </Box>
        <Divider />
        <List>
          {navigationItems.map((item) => (
            <ListItem
              key={item.text}
              button
              component={Link}
              to={item.path}
              onClick={handleMobileMenuToggle}
              sx={{
                backgroundColor: isActive(item.path) ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
                '&:hover': {
                  backgroundColor: alpha(theme.palette.primary.main, 0.05),
                },
              }}
            >
              <ListItemIcon sx={{ color: isActive(item.path) ? 'primary.main' : 'inherit' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                sx={{
                  '& .MuiListItemText-primary': {
                    fontWeight: isActive(item.path) ? 600 : 400,
                    color: isActive(item.path) ? 'primary.main' : 'inherit',
                  },
                }}
              />
            </ListItem>
          ))}
        </List>
        <Divider />
        <List>
          {isAuthenticated ? (
            <>
              <ListItem>
                <ListItemIcon>
                  <Favorite />
                </ListItemIcon>
                <ListItemText
                  primary={t('wishlist')}
                  secondary={`${wishlist.length} ${t('items')}`}
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <History />
                </ListItemIcon>
                <ListItemText
                  primary={t('orderHistory')}
                />
              </ListItem>
            </>
          ) : (
            <ListItem button onClick={handleAuthClick}>
              <ListItemIcon>
                <Person />
              </ListItemIcon>
              <ListItemText primary={t('login')} />
            </ListItem>
          )}
          <ListItem>
            <ListItemText
              primary={t('cart')}
              secondary={`${cartItemCount} ${t('items')} - ${t('currency')} ${cartTotal.toFixed(2)}`}
            />
          </ListItem>
        </List>
      </Drawer>

      {/* Auth Modal */}
      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />

      {/* Search Overlay */}
      {isSearchOpen && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 1300,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            pt: 10,
          }}
          onClick={toggleSearch}
        >
          <Box
            sx={{
              backgroundColor: 'background.paper',
              borderRadius: 2,
              p: 3,
              width: '90%',
              maxWidth: 600,
              boxShadow: 3,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Search sx={{ color: 'text.secondary' }} />
              <InputBase
                placeholder={t('searchProducts')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{
                  flex: 1,
                  fontSize: '1.1rem',
                  '& input': {
                    padding: 0,
                  },
                }}
                autoFocus
              />
              <IconButton onClick={toggleSearch}>
                <Close />
              </IconButton>
            </Box>
          </Box>
        </Box>
      )}
    </>
  );
};

export default Navbar; 