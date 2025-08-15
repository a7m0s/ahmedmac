import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  IconButton,
  TextField,
  Divider,
  useTheme,
  useMediaQuery,
  Alert,
} from '@mui/material';
import {
  Add,
  Remove,
  Delete,
  ShoppingCart,
  ArrowBack,
  LocalShipping,
  Payment,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/store';
import toast from 'react-hot-toast';

const Cart = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  
  const {
    cart,
    cartTotal,
    updateCartItemQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      toast.success(t('removedFromCart'));
    } else {
      updateCartItemQuantity(productId, newQuantity);
    }
  };

  const handleRemoveItem = (productId) => {
    removeFromCart(productId);
    toast.success(t('removedFromCart'));
  };

  const handleClearCart = () => {
    clearCart();
    toast.success(t('cartCleared'));
  };

  const handleCheckout = () => {
    console.log('Checkout button clicked!');
    console.log('Current cart:', cart);
    console.log('Navigating to checkout...');
    navigate('/checkout');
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
        duration: 0.3,
      },
    },
  };

  if (cart.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <ShoppingCart sx={{ fontSize: 80, color: 'text.secondary', mb: 3 }} />
            <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
              {t('cartEmpty')}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
              {t('cartEmptyDescription')}
            </Typography>
            <Button
              component={Link}
              to="/products"
              variant="contained"
              size="large"
              startIcon={<ArrowBack />}
              sx={{ px: 4, py: 1.5 }}
            >
              {t('continueShopping')}
            </Button>
          </Box>
        </motion.div>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 600 }}>
            {t('cart')} ({cart.length} {t('items')})
          </Typography>
          <Button
            onClick={handleClearCart}
            variant="outlined"
            color="error"
            size="small"
          >
            {t('clearCart')}
          </Button>
        </Box>
      </motion.div>

      <Grid container spacing={4}>
        {/* Cart Items */}
        <Grid item xs={12} lg={8}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {cart.map((item) => (
              <motion.div key={item.id} variants={itemVariants}>
                <Card sx={{ mb: 3 }}>
                  <CardContent>
                    <Grid container spacing={3} alignItems="center">
                      {/* Product Image */}
                      <Grid item xs={12} sm={3}>
                        <CardMedia
                          component="img"
                          height="120"
                          image={item.image}
                          alt={t(item.name)}
                          sx={{ objectFit: 'cover', borderRadius: 1 }}
                        />
                      </Grid>

                      {/* Product Details */}
                      <Grid item xs={12} sm={4}>
                        <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                          {t(item.name)}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          {item.description}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {item.weight} {t(item.unit)}
                        </Typography>
                      </Grid>

                      {/* Quantity Controls */}
                      <Grid item xs={12} sm={3}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <IconButton
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            size="small"
                          >
                            <Remove />
                          </IconButton>
                          <TextField
                            value={item.quantity}
                            onChange={(e) => {
                              const newQuantity = parseInt(e.target.value) || 1;
                              handleQuantityChange(item.id, newQuantity);
                            }}
                            size="small"
                            sx={{ width: 60, textAlign: 'center' }}
                            inputProps={{ min: 1, style: { textAlign: 'center' } }}
                          />
                          <IconButton
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            size="small"
                          >
                            <Add />
                          </IconButton>
                        </Box>
                      </Grid>

                      {/* Price and Remove */}
                      <Grid item xs={12} sm={2}>
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography variant="h6" color="primary" sx={{ fontWeight: 600, mb: 1 }}>
                            {t('currency')} {(item.price * item.quantity).toFixed(2)}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            {t('currency')} {item.price.toFixed(2)} {t('each')}
                          </Typography>
                          <IconButton
                            onClick={() => handleRemoveItem(item.id)}
                            color="error"
                            size="small"
                          >
                            <Delete />
                          </IconButton>
                        </Box>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Grid>

        {/* Order Summary */}
        <Grid item xs={12} lg={4}>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card sx={{ p: 3, position: 'sticky', top: 20 }}>
              <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
                {t('orderSummary')}
              </Typography>

              {/* Summary Items */}
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body1">
                    {t('subtotal')} ({cart.length} {t('items')})
                  </Typography>
                  <Typography variant="body1" fontWeight={600}>
                    {t('currency')} {cartTotal.toFixed(2)}
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="body1">
                    {t('shipping')}
                  </Typography>
                  <Typography variant="body1" color="success.main" fontWeight={600}>
                    {t('free')}
                  </Typography>
                </Box>
                
                <Divider sx={{ my: 2 }} />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6" fontWeight={600}>
                    {t('total')}
                  </Typography>
                  <Typography variant="h6" color="primary" fontWeight={600}>
                    {t('currency')} {cartTotal.toFixed(2)}
                  </Typography>
                </Box>
              </Box>

              {/* Shipping Info */}
              <Alert severity="info" sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LocalShipping />
                  <Typography variant="body2">
                    {t('freeShippingInfo')}
                  </Typography>
                </Box>
              </Alert>

              {/* Checkout Button */}
              <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={handleCheckout}
                startIcon={<Payment />}
                sx={{ py: 1.5, mb: 2 }}
              >
                {t('proceedToCheckout')}
              </Button>

              {/* Test Button */}
              <Button
                variant="outlined"
                size="large"
                fullWidth
                onClick={() => {
                  console.log('Test button clicked!');
                  alert('Test button works!');
                }}
                sx={{ py: 1.5, mb: 2 }}
              >
                Test Button
              </Button>

              {/* Continue Shopping */}
              <Button
                component={Link}
                to="/products"
                variant="outlined"
                fullWidth
                startIcon={<ArrowBack />}
              >
                {t('continueShopping')}
              </Button>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Cart; 