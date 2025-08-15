import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Typography,
  Box,
  Chip,
  Rating,
  IconButton,
} from '@mui/material';
import {
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  LocalOffer,
} from '@mui/icons-material';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store/store';
import toast from 'react-hot-toast';

const ProductCard3D = ({ product, onAddToCart, onWishlistToggle, isInWishlist }) => {
  const { t } = useTranslation();
  const { isAuthenticated } = useStore();
  
  const [isHovered, setIsHovered] = useState(false);
  
  // 3D motion values
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Transform mouse position to rotation
  const rotateX = useTransform(y, [-100, 100], [10, -10]); // reduced from 30deg
  const rotateY = useTransform(x, [-100, 100], [-10, 10]); // reduced from 30deg
  
  // Smooth spring animation
  const springConfig = { damping: 30, stiffness: 120 }; // softer spring
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = event.clientX - centerX;
    const mouseY = event.clientY - centerY;
    
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleWishlistClick = () => {
    if (!isAuthenticated) {
      toast.error(t('loginRequired'));
      return;
    }
    onWishlistToggle(product);
  };

  return (
    <motion.div
      style={{
        perspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      whileHover={{ scale: 1.01 }} // reduced from 1.02
      transition={{ duration: 0.15 }} // reduced from 0.3
    >
      <motion.div
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        <Card
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
            border: '1px solid rgba(0, 0, 0, 0.05)',
            borderRadius: 3,
            boxShadow: isHovered 
              ? '0 20px 40px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.1)'
              : '0 8px 25px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.05)',
            transition: 'all 0.3s ease',
            position: 'relative',
            overflow: 'visible',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
              borderRadius: 3,
              zIndex: 1,
              pointerEvents: 'none',
            },
          }}
        >
          {/* 3D Image Container */}
          <Box sx={{ position: 'relative', overflow: 'hidden' }}>
            <motion.div
              style={{
                transformStyle: 'preserve-3d',
              }}
              animate={{
                scale: isHovered ? 1.02 : 1, // reduced from 1.05
              }}
              transition={{ duration: 0.15 }} // reduced from 0.3
            >
              <CardMedia
                component="img"
                height="200"
                image={product.image}
                alt={t(product.name)}
                sx={{
                  objectFit: 'cover',
                  filter: isHovered ? 'brightness(1.05) contrast(1.05)' : 'brightness(1) contrast(1)', // less intense
                  transition: 'filter 0.15s ease', // reduced from 0.3s
                }}
              />
            </motion.div>
            
            {/* 3D Sale Badge */}
            {product.isOnSale && (
              <motion.div
                initial={{ scale: 0, rotate: -90 }} // less dramatic rotate
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.2, delay: 0.1 }} // reduced duration and delay
                style={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  zIndex: 2,
                }}
              >
                <Chip
                  icon={<LocalOffer />}
                  label={t('onSale')}
                  color="secondary"
                  size="small"
                  sx={{
                    background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
                    color: 'white',
                    fontWeight: 600,
                    boxShadow: '0 2px 8px rgba(255, 107, 107, 0.2)', // less shadow
                    transform: 'rotate(10deg)', // less tilt
                  }}
                />
              </motion.div>
            )}
            
            {/* 3D Wishlist Button - moved to top-right, below sale badge */}
            <motion.div
              style={{
                position: 'absolute',
                top: product.isOnSale ? 52 : 12, // below badge if present, else top
                right: 12,
                zIndex: 2,
              }}
              whileHover={{ scale: 1.05 }} // reduced from 1.1
              whileTap={{ scale: 0.97 }} // reduced from 0.9
            >
              <IconButton
                onClick={handleWishlistClick}
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)', // less shadow
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 1)',
                    boxShadow: '0 3px 10px rgba(0, 0, 0, 0.12)', // less shadow
                  },
                }}
                size="small"
              >
                <Favorite
                  color={isInWishlist ? 'error' : 'action'}
                  sx={{
                    filter: isInWishlist ? 'drop-shadow(0 1px 2px rgba(244, 67, 54, 0.2))' : 'none', // less shadow
                  }}
                />
              </IconButton>
            </motion.div>
          </Box>
          
          <CardContent sx={{ flexGrow: 1, position: 'relative', zIndex: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 600, 
                  flex: 1,
                  background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {t(product.name)}
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Rating value={product.rating} readOnly size="small" />
              <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                ({product.reviews})
              </Typography>
            </Box>
            
            <Typography 
              variant="body2" 
              color="text.secondary" 
              sx={{ 
                mb: 2,
                lineHeight: 1.5,
              }}
            >
              {product.description}
            </Typography>
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {t('currency')} {product.price.toFixed(2)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {product.weight} {t(product.unit)}
              </Typography>
            </Box>

            {/* 3D Features */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
              {product.features.slice(0, 2).map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 10 }} // less movement
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.15, delay: index * 0.05 }} // reduced duration and delay
                >
                  <Chip
                    label={t(feature)}
                    size="small"
                    variant="outlined"
                    sx={{
                      fontSize: '0.7rem',
                      background: 'rgba(25, 118, 210, 0.05)',
                      border: '1px solid rgba(25, 118, 210, 0.2)',
                      color: '#1976d2',
                    }}
                  />
                </motion.div>
              ))}
            </Box>
          </CardContent>
          
          <CardActions sx={{ p: 2, pt: 0, position: 'relative', zIndex: 2 }}>
            <motion.div
              style={{ width: '100%' }}
              whileHover={{ scale: 1.01 }} // reduced from 1.02
              whileTap={{ scale: 0.99 }} // reduced from 0.98
            >
              <Button
                fullWidth
                variant="contained"
                startIcon={<ShoppingCart />}
                onClick={() => onAddToCart(product)}
                disabled={!product.inStock}
                sx={{
                  background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                  boxShadow: '0 2px 8px rgba(25, 118, 210, 0.15)', // less shadow
                  borderRadius: 2,
                  fontWeight: 600,
                  textTransform: 'none',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #1565c0 0%, #1976d2 100%)',
                    boxShadow: '0 3px 12px rgba(25, 118, 210, 0.18)', // less shadow
                    transform: 'translateY(-1px)', // less movement
                  },
                  '&:disabled': {
                    background: 'linear-gradient(135deg, #bdbdbd 0%, #9e9e9e 100%)',
                    boxShadow: 'none',
                  },
                }}
              >
                {t('addToCart')}
              </Button>
            </motion.div>
          </CardActions>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default ProductCard3D; 