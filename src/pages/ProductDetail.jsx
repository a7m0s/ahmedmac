import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Rating,
  Chip,
  Divider,
  TextField,
  useTheme,
  useMediaQuery,
  Tabs,
  Tab,
  Alert,
  Breadcrumbs,
  Link as MuiLink,
} from '@mui/material';
import {
  ShoppingCart,
  Favorite,
  Share,
  Star,
  LocalOffer,
  Verified,
  LocalShipping,
  Refresh,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/store';
import toast from 'react-hot-toast';

const ProductDetail = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { getProductById, getProductsByCategory, addToCart, addToWishlist, removeFromWishlist, wishlist, isAuthenticated } = useStore();
  
  const product = getProductById(parseInt(id));
  const relatedProducts = product ? getProductsByCategory(product.category).filter(p => p.id !== product.id).slice(0, 4) : [];

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h4" sx={{ mb: 2 }}>
            {t('productNotFound')}
          </Typography>
          <Button
            component={Link}
            to="/products"
            variant="contained"
            size="large"
          >
            {t('backToProducts')}
          </Button>
        </Box>
      </Container>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(t('addedToCart'));
  };

  const isInWishlist = wishlist.some(item => item.id === product.id);

  const handleWishlistToggle = () => {
    if (!isAuthenticated) {
      toast.error(t('loginRequired'));
      return;
    }

    if (isInWishlist) {
      removeFromWishlist(product.id);
      toast.success(t('removedFromWishlist'));
    } else {
      addToWishlist(product);
      toast.success(t('addedToWishlist'));
    }
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= product.stockQuantity) {
      setQuantity(newQuantity);
    }
  };

  const TabPanel = ({ children, value, index }) => (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`product-tabpanel-${index}`}
      aria-labelledby={`product-tab-${index}`}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );

  const ProductImage = ({ image, alt, onClick, isSelected }) => (
    <Box
      onClick={onClick}
      sx={{
        cursor: 'pointer',
        border: isSelected ? `2px solid ${theme.palette.primary.main}` : '2px solid transparent',
        borderRadius: 1,
        overflow: 'hidden',
        '&:hover': {
          opacity: 0.8,
        },
      }}
    >
      <img
        src={image}
        alt={alt}
        style={{
          width: '100%',
          height: '80px',
          objectFit: 'cover',
        }}
      />
    </Box>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <MuiLink component={Link} to="/" color="inherit">
          {t('home')}
        </MuiLink>
        <MuiLink component={Link} to="/products" color="inherit">
          {t('products')}
        </MuiLink>
        <MuiLink component={Link} to={`/products?category=${product.category}`} color="inherit">
          {t(product.category)}
        </MuiLink>
        <Typography color="text.primary">{t(product.name)}</Typography>
      </Breadcrumbs>

      <Grid container spacing={4}>
        {/* Product Images */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card sx={{ mb: 2 }}>
              <CardMedia
                component="img"
                height="400"
                image={product.image}
                alt={t(product.name)}
                sx={{ objectFit: 'cover' }}
              />
            </Card>
            
            {/* Thumbnail Images */}
            <Box sx={{ display: 'flex', gap: 1 }}>
              {[product.image, product.image, product.image, product.image].map((image, index) => (
                <ProductImage
                  key={index}
                  image={image}
                  alt={`${t(product.name)} ${index + 1}`}
                  onClick={() => setSelectedImage(index)}
                  isSelected={selectedImage === index}
                />
              ))}
            </Box>
          </motion.div>
        </Grid>

        {/* Product Info */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Typography variant="h3" sx={{ mb: 2, fontWeight: 600 }}>
              {t(product.name)}
            </Typography>

            {/* Rating */}
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Rating value={product.rating} readOnly size="small" />
              <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                ({product.reviews} {t('reviews')})
              </Typography>
            </Box>

            {/* Price */}
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mr: 2 }}>
                {t('currency')} {product.price.toFixed(2)}
              </Typography>
              {product.isOnSale && (
                <Typography
                  variant="h6"
                  color="text.secondary"
                  sx={{ textDecoration: 'line-through' }}
                >
                  {t('currency')} {product.originalPrice.toFixed(2)}
                </Typography>
              )}
            </Box>

            {/* Features */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
              {product.features.map((feature) => (
                <Chip
                  key={feature}
                  label={t(feature)}
                  size="small"
                  variant="outlined"
                  icon={<Verified />}
                />
              ))}
            </Box>

            {/* Description */}
            <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.6 }}>
              {product.description}
            </Typography>

            {/* Stock Status */}
            <Alert
              severity={product.inStock ? 'success' : 'error'}
              sx={{ mb: 3 }}
              icon={product.inStock ? <Verified /> : <Refresh />}
            >
              {product.inStock ? t('inStock') : t('outOfStock')}
            </Alert>

            {/* Quantity and Add to Cart */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
                {t('quantity')}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Button
                  variant="outlined"
                  onClick={() => handleQuantityChange(quantity - 1)}
                  disabled={quantity <= 1}
                >
                  -
                </Button>
                <TextField
                  value={quantity}
                  onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                  size="small"
                  sx={{ width: 80, textAlign: 'center' }}
                  inputProps={{ min: 1, max: product.stockQuantity, style: { textAlign: 'center' } }}
                />
                <Button
                  variant="outlined"
                  onClick={() => handleQuantityChange(quantity + 1)}
                  disabled={quantity >= product.stockQuantity}
                >
                  +
                </Button>
              </Box>
              <Typography variant="body2" color="text.secondary">
                {t('available')}: {product.stockQuantity} {t(product.unit)}
              </Typography>
            </Box>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<ShoppingCart />}
                onClick={handleAddToCart}
                disabled={!product.inStock}
                sx={{ flex: 1 }}
              >
                {t('addToCart')}
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={isInWishlist ? <Favorite /> : <FavoriteBorder />}
                onClick={handleWishlistToggle}
                color={isInWishlist ? 'error' : 'primary'}
              >
                {isInWishlist ? t('removeFromWishlist') : t('addToWishlist')}
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<Share />}
              >
                {t('share')}
              </Button>
            </Box>

            {/* Shipping Info */}
            <Alert severity="info" icon={<LocalShipping />}>
              <Typography variant="body2">
                {t('freeShippingInfo')}
              </Typography>
            </Alert>
          </motion.div>
        </Grid>
      </Grid>

      {/* Product Details Tabs */}
      <Box sx={{ mt: 6 }}>
        <Card>
          <Tabs
            value={activeTab}
            onChange={(e, newValue) => setActiveTab(newValue)}
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label={t('description')} />
            <Tab label={t('ingredients')} />
            <Tab label={t('nutritionalInfo')} />
            <Tab label={t('reviews')} />
          </Tabs>

          <TabPanel value={activeTab} index={0}>
            <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
              {t('productDescription')}
            </Typography>
          </TabPanel>

          <TabPanel value={activeTab} index={1}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              {t('ingredients')}
            </Typography>
            <Box component="ul" sx={{ pl: 2 }}>
              {product.ingredients.map((ingredient, index) => (
                <Typography component="li" key={index} sx={{ mb: 1 }}>
                  {ingredient}
                </Typography>
              ))}
            </Box>
          </TabPanel>

          <TabPanel value={activeTab} index={2}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              {t('nutritionalInfo')} (per 100{t(product.unit)})
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6} sm={3}>
                <Card sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="h6" color="primary">
                    {product.nutritionalInfo.calories}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t('calories')}
                  </Typography>
                </Card>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Card sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="h6" color="primary">
                    {product.nutritionalInfo.protein}g
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t('protein')}
                  </Typography>
                </Card>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Card sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="h6" color="primary">
                    {product.nutritionalInfo.fat}g
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t('fat')}
                  </Typography>
                </Card>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Card sx={{ p: 2, textAlign: 'center' }}>
                  <Typography variant="h6" color="primary">
                    {product.nutritionalInfo.carbs}g
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {t('carbs')}
                  </Typography>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>

          <TabPanel value={activeTab} index={3}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              {t('reviews')} ({product.reviews})
            </Typography>
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="body1" color="text.secondary">
                {t('noReviewsYet')}
              </Typography>
              <Button
                variant="outlined"
                sx={{ mt: 2 }}
                startIcon={<Star />}
              >
                {t('writeReview')}
              </Button>
            </Box>
          </TabPanel>
        </Card>
      </Box>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <Box sx={{ mt: 6 }}>
          <Typography variant="h4" sx={{ mb: 4, fontWeight: 600 }}>
            {t('relatedProducts')}
          </Typography>
          
          <Grid container spacing={3}>
            {relatedProducts.map((relatedProduct) => (
              <Grid item xs={12} sm={6} md={3} key={relatedProduct.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  viewport={{ once: true }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      cursor: 'pointer',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        transition: 'transform 0.3s ease',
                      },
                    }}
                    onClick={() => navigate(`/products/${relatedProduct.id}`)}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image={relatedProduct.image}
                      alt={t(relatedProduct.name)}
                      sx={{ objectFit: 'cover' }}
                    />
                    <CardContent>
                      <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                        {t(relatedProduct.name)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {relatedProduct.description}
                      </Typography>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="h6" color="primary" sx={{ fontWeight: 600 }}>
                          {t('currency')} {relatedProduct.price.toFixed(2)}
                        </Typography>
                        <Rating value={relatedProduct.rating} readOnly size="small" />
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Container>
  );
};

export default ProductDetail; 