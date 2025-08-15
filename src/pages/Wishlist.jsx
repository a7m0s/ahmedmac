import React from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  IconButton,
  Chip,
  Alert,
  Badge,
} from '@mui/material';
import {
  Favorite,
  ShoppingCart,
  Delete,
  Visibility,
  Star,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store/store';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Wishlist = () => {
  const { t } = useTranslation();
  const { wishlist, addToCart, removeFromWishlist, user, isAuthenticated } = useStore();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            {t('loginRequired')}
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            {t('loginToViewWishlist')}
          </Typography>
          <Button variant="contained" onClick={() => navigate('/')}>
            {t('goToHome')}
          </Button>
        </Alert>
      </Container>
    );
  }

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success(t('addedToCart'));
  };

  const handleRemoveFromWishlist = (productId) => {
    removeFromWishlist(productId);
    toast.success(t('removedFromWishlist'));
  };

  const handleViewProduct = (productId) => {
    navigate(`/product/${productId}`);
  };

  if (wishlist.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Favorite sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h4" gutterBottom>
            {t('wishlistEmpty')}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            {t('wishlistEmptyDescription')}
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/products')}
            startIcon={<ShoppingCart />}
          >
            {t('startShopping')}
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {t('wishlist')}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {t('wishlistDescription')} ({wishlist.length} {t('items')})
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {wishlist.map((product) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                component="img"
                height="200"
                image={product.image}
                alt={t(product.name)}
                sx={{ objectFit: 'cover' }}
              />
              
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                  <Typography variant="h6" component="h3" noWrap>
                    {t(product.name)}
                  </Typography>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => handleRemoveFromWishlist(product.id)}
                  >
                    <Delete />
                  </IconButton>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Star sx={{ color: 'warning.main', fontSize: 16, mr: 0.5 }} />
                  <Typography variant="body2" color="text.secondary">
                    {product.rating} ({product.reviews})
                  </Typography>
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {product.description}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Typography variant="h6" color="primary">
                    {t('currency')} {product.price.toFixed(2)}
                  </Typography>
                  {product.originalPrice > product.price && (
                    <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                      {t('currency')} {product.originalPrice.toFixed(2)}
                    </Typography>
                  )}
                </Box>

                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  {product.isNew && (
                    <Chip label={t('new')} color="success" size="small" />
                  )}
                  {product.isOnSale && (
                    <Chip label={t('sale')} color="error" size="small" />
                  )}
                  {!product.inStock && (
                    <Chip label={t('outOfStock')} color="default" size="small" />
                  )}
                </Box>
              </CardContent>

              <CardActions sx={{ p: 2, pt: 0 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Visibility />}
                  onClick={() => handleViewProduct(product.id)}
                  sx={{ mb: 1 }}
                >
                  {t('viewDetails')}
                </Button>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<ShoppingCart />}
                  onClick={() => handleAddToCart(product)}
                  disabled={!product.inStock}
                >
                  {product.inStock ? t('addToCart') : t('outOfStock')}
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {wishlist.length > 0 && (
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Button
            variant="outlined"
            size="large"
            onClick={() => navigate('/products')}
            startIcon={<ShoppingCart />}
          >
            {t('continueShopping')}
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default Wishlist; 