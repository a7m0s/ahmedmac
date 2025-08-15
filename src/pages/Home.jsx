import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  Chip,
  Rating,
  Stack,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  LocalShipping,
  Verified,
  Favorite,
  Star,
  ShoppingCart,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/store';
import toast from 'react-hot-toast';
import Background3D from '../components/Background3D';
import ProductCard3D from '../components/ProductCard3D';

const Home = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { getFeaturedProducts, addToCart, addToWishlist, removeFromWishlist, wishlist, isAuthenticated } = useStore();

  const featuredProducts = getFeaturedProducts();

  const categories = [
    {
      name: t('milk'),
      icon: '🥛',
      path: '/products?category=milk',
      color: '#E3F2FD',
    },
    {
      name: t('cheese'),
      icon: '🧀',
      path: '/products?category=cheese',
      color: '#FFF3E0',
    },
    {
      name: t('yogurt'),
      icon: '🍶',
      path: '/products?category=yogurt',
      color: '#F3E5F5',
    },
    {
      name: t('butter'),
      icon: '🧈',
      path: '/products?category=butter',
      color: '#FFF8E1',
    },
    {
      name: t('cream'),
      icon: '🥛',
      path: '/products?category=cream',
      color: '#F1F8E9',
    },
    {
      name: t('iceCream'),
      icon: '🍦',
      path: '/products?category=iceCream',
      color: '#E8F5E8',
    },
  ];

  const features = [
    {
      icon: <LocalShipping sx={{ fontSize: 40 }} />,
      title: t('fastDelivery'),
      description: t('fastDeliveryDesc'),
    },
    {
      icon: <Verified sx={{ fontSize: 40 }} />,
      title: t('qualityAssurance'),
      description: t('qualityAssuranceDesc'),
    },
    {
      icon: <Favorite sx={{ fontSize: 40 }} />,
      title: t('freshProducts'),
      description: t('freshProductsDesc'),
    },
  ];

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    toast.success(t('addedToCart'));
  };

  const handleWishlistToggle = (product) => {
    if (!isAuthenticated) {
      toast.error(t('loginRequired'));
      return;
    }

    const isInWishlist = wishlist.some(item => item.id === product.id);
    if (isInWishlist) {
      removeFromWishlist(product.id);
      toast.success(t('removedFromWishlist'));
    } else {
      addToWishlist(product);
      toast.success(t('addedToWishlist'));
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <Box>
      <Background3D />
      
      {/* Hero Section */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: 'white',
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)',
            zIndex: 1,
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                    fontWeight: 700,
                    mb: 2,
                    lineHeight: 1.2,
                  }}
                >
                  {t('heroTitle')}
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    mb: 4,
                    opacity: 0.9,
                    lineHeight: 1.6,
                  }}
                >
                  {t('heroSubtitle')}
                </Typography>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      component={Link}
                      to="/products"
                      variant="contained"
                      size="large"
                      sx={{
                        backgroundColor: 'white',
                        color: 'primary.main',
                        borderRadius: 3,
                        px: 4,
                        py: 1.5,
                        fontWeight: 600,
                        boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                        '&:hover': {
                          backgroundColor: 'grey.100',
                          boxShadow: '0 12px 35px rgba(0, 0, 0, 0.2)',
                          transform: 'translateY(-2px)',
                        },
                      }}
                    >
                      {t('shopNow')}
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      component={Link}
                      to="/about"
                      variant="outlined"
                      size="large"
                      sx={{
                        borderColor: 'white',
                        color: 'white',
                        borderRadius: 3,
                        px: 4,
                        py: 1.5,
                        fontWeight: 600,
                        borderWidth: 2,
                        backdropFilter: 'blur(10px)',
                        '&:hover': {
                          borderColor: 'white',
                          backgroundColor: 'rgba(255,255,255,0.1)',
                          boxShadow: '0 8px 25px rgba(255, 255, 255, 0.2)',
                        },
                      }}
                    >
                      {t('learnMore')}
                    </Button>
                  </motion.div>
                </Stack>
              </motion.div>
            </Grid>
            <Grid item xs={12} md={6}>
              <motion.div
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Box
                  sx={{
                    textAlign: 'center',
                    fontSize: '8rem',
                    opacity: 0.1,
                  }}
                >
                  🥛
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <motion.div variants={itemVariants}>
                  <motion.div
                    whileHover={{ 
                      scale: 1.02, 
                      y: -5,
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card
                      sx={{
                        textAlign: 'center',
                        p: 3,
                        height: '100%',
                        borderRadius: 3,
                        background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
                        boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                        border: '1px solid rgba(0, 0, 0, 0.05)',
                        '&:hover': {
                          boxShadow: '0 15px 35px rgba(0, 0, 0, 0.15)',
                        },
                      }}
                    >
                      <Box sx={{ color: 'primary.main', mb: 2 }}>
                        {feature.icon}
                      </Box>
                      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                        {feature.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {feature.description}
                      </Typography>
                    </Card>
                  </motion.div>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </Container>

      {/* Categories Section */}
      <Box sx={{ backgroundColor: 'grey.50', py: 8 }}>
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h2"
              sx={{
                textAlign: 'center',
                mb: 6,
                fontWeight: 600,
              }}
            >
              {t('categories')}
            </Typography>
          </motion.div>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Grid container spacing={3}>
              {categories.map((category, index) => (
                <Grid item xs={6} sm={4} md={2} key={index}>
                  <motion.div variants={itemVariants}>
                    <motion.div
                      whileHover={{ 
                        scale: 1.05, 
                        rotateY: 5,
                        rotateX: 5,
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Card
                        component={Link}
                        to={category.path}
                        sx={{
                          textAlign: 'center',
                          p: 3,
                          textDecoration: 'none',
                          color: 'inherit',
                          backgroundColor: category.color,
                          borderRadius: 3,
                          boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                          backdropFilter: 'blur(10px)',
                          '&:hover': {
                            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.15)',
                            transform: 'translateY(-5px)',
                          },
                        }}
                      >
                        <Typography variant="h3" sx={{ mb: 1 }}>
                          {category.icon}
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                          {category.name}
                        </Typography>
                      </Card>
                    </motion.div>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </Container>
      </Box>

      {/* Featured Products Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Typography
            variant="h2"
            sx={{
              textAlign: 'center',
              mb: 6,
              fontWeight: 600,
            }}
          >
            {t('featuredProducts')}
          </Typography>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Grid container spacing={4}>
            {featuredProducts.slice(0, 4).map((product) => (
              <Grid item xs={12} sm={6} md={3} key={product.id}>
                <motion.div variants={itemVariants}>
                  <ProductCard3D
                    product={product}
                    onAddToCart={handleAddToCart}
                    onWishlistToggle={handleWishlistToggle}
                    isInWishlist={wishlist.some(item => item.id === product.id)}
                  />
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
        
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Button
            component={Link}
            to="/products"
            variant="outlined"
            size="large"
            sx={{ px: 4, py: 1.5 }}
          >
            {t('viewAllProducts')}
          </Button>
        </Box>
      </Container>

      {/* CTA Section */}
      <Box
        sx={{
          backgroundColor: 'primary.main',
          color: 'white',
          py: 8,
        }}
      >
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h3"
              sx={{
                textAlign: 'center',
                mb: 3,
                fontWeight: 600,
              }}
            >
              {t('readyToOrder')}
            </Typography>
            <Typography
              variant="h6"
              sx={{
                textAlign: 'center',
                mb: 4,
                opacity: 0.9,
              }}
            >
              {t('orderNowDesc')}
            </Typography>
            <Box sx={{ textAlign: 'center' }}>
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  component={Link}
                  to="/products"
                  variant="contained"
                  size="large"
                  sx={{
                    backgroundColor: 'white',
                    color: 'primary.main',
                    px: 4,
                    py: 1.5,
                    '&:hover': {
                      backgroundColor: 'grey.100',
                    },
                  }}
                >
                  {t('startShopping')}
                </Button>
              </motion.div>
            </Box>
          </motion.div>
        </Container>
      </Box>
    </Box>
  );
};

export default Home; 