import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  Chip,
  Rating,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Checkbox,
  FormControlLabel,
  Slider,
  Drawer,
  IconButton,
  useTheme,
  useMediaQuery,
  Pagination,
  Stack,
  Breadcrumbs,
  Link as MuiLink,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  FilterList,
  ViewList,
  ViewModule,
  Search,
  Clear,
  ExpandMore,
  ShoppingCart,
  Favorite,
  LocalOffer,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/store';
import toast from 'react-hot-toast';
import ProductCard3D from '../components/ProductCard3D';

const Products = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [searchParams, setSearchParams] = useSearchParams();
  
  const {
    getFilteredProducts,
    searchQuery,
    setSearchQuery,
    addToCart,
    addToWishlist,
    removeFromWishlist,
    wishlist,
    isAuthenticated,
  } = useStore();

  // State
  const [viewMode, setViewMode] = useState('grid');
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'all',
    minPrice: 0,
    maxPrice: 100,
    features: [],
    inStockOnly: false,
    sortBy: 'newest',
  });
  const [page, setPage] = useState(1);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [productsPerPage] = useState(12);

  // Get filtered products
  const allProducts = getFilteredProducts({
    ...filters,
    search: searchQuery,
  });

  // Pagination
  const totalPages = Math.ceil(allProducts.length / productsPerPage);
  const startIndex = (page - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const currentProducts = allProducts.slice(startIndex, endIndex);

  // Categories
  const categories = [
    { value: 'all', label: t('allProducts') },
    { value: 'milk', label: t('milk') },
    { value: 'cheese', label: t('cheese') },
    { value: 'yogurt', label: t('yogurt') },
    { value: 'butter', label: t('butter') },
    { value: 'cream', label: t('cream') },
    { value: 'iceCream', label: t('iceCream') },
  ];

  // Features
  const availableFeatures = [
    { value: 'organic', label: t('organic') },
    { value: 'fresh', label: t('fresh') },
    { value: 'natural', label: t('natural') },
    { value: 'pasteurized', label: t('pasteurized') },
    { value: 'fortified', label: t('fortified') },
  ];

  // Sort options
  const sortOptions = [
    { value: 'newest', label: t('newest') },
    { value: 'popular', label: t('popular') },
    { value: 'rating', label: t('rating') },
    { value: 'price-low-high', label: t('priceLowToHigh') },
    { value: 'price-high-low', label: t('priceHighToLow') },
  ];

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.category !== 'all') {
      params.set('category', filters.category);
    }
    if (searchQuery) {
      params.set('search', searchQuery);
    }
    setSearchParams(params);
  }, [filters.category, searchQuery, setSearchParams]);

  // Handle filter changes
  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
    setPage(1); // Reset to first page when filters change
  };

  const handleFeatureToggle = (feature) => {
    setFilters(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({
      category: 'all',
      minPrice: 0,
      maxPrice: 100,
      features: [],
      inStockOnly: false,
      sortBy: 'newest',
    });
    setSearchQuery('');
    setPage(1);
  };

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

  const FilterSection = () => (
    <Box sx={{ p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {t('filterBy')}
        </Typography>
        <Button
          startIcon={<Clear />}
          onClick={clearFilters}
          size="small"
          color="secondary"
        >
          {t('clear')}
        </Button>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Category Filter */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel>{t('category')}</InputLabel>
        <Select
          value={filters.category}
          onChange={(e) => handleFilterChange('category', e.target.value)}
          label={t('category')}
        >
          {categories.map((category) => (
            <MenuItem key={category.value} value={category.value}>
              {category.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Price Range */}
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        {t('priceRange')}
      </Typography>
      <Slider
        value={[filters.minPrice, filters.maxPrice]}
        onChange={(event, newValue) => {
          handleFilterChange('minPrice', newValue[0]);
          handleFilterChange('maxPrice', newValue[1]);
        }}
        valueLabelDisplay="auto"
        min={0}
        max={100}
        sx={{ mb: 3 }}
      />
      <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
        <TextField
          size="small"
          label={t('minPrice')}
          value={filters.minPrice}
          onChange={(e) => handleFilterChange('minPrice', Number(e.target.value))}
          type="number"
        />
        <TextField
          size="small"
          label={t('maxPrice')}
          value={filters.maxPrice}
          onChange={(e) => handleFilterChange('maxPrice', Number(e.target.value))}
          type="number"
        />
      </Box>

      {/* Features Filter */}
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        {t('features')}
      </Typography>
      <List dense>
        {availableFeatures.map((feature) => (
          <ListItem key={feature.value} dense>
            <FormControlLabel
              control={
                <Checkbox
                  checked={filters.features.includes(feature.value)}
                  onChange={() => handleFeatureToggle(feature.value)}
                  size="small"
                />
              }
              label={feature.label}
            />
          </ListItem>
        ))}
      </List>

      {/* Stock Filter */}
      <FormControlLabel
        control={
          <Checkbox
            checked={filters.inStockOnly}
            onChange={(e) => handleFilterChange('inStockOnly', e.target.checked)}
          />
        }
        label={t('inStockOnly')}
        sx={{ mt: 2 }}
      />
    </Box>
  );

  const ProductCard = ({ product }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <ProductCard3D
        product={product}
        onAddToCart={handleAddToCart}
        onWishlistToggle={handleWishlistToggle}
        isInWishlist={wishlist.some(item => item.id === product.id)}
      />
    </motion.div>
  );

  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs sx={{ mb: 3 }}>
          <MuiLink component={Link} to="/" color="inherit">
            {t('home')}
          </MuiLink>
          <Typography color="text.primary">{t('products')}</Typography>
        </Breadcrumbs>

        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 600 }}>
            {t('products')}
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {/* Search */}
            <TextField
              size="small"
              placeholder={t('searchProducts')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
              sx={{ minWidth: 200 }}
            />
            
            {/* View Mode Toggle */}
            <Box sx={{ display: 'flex', border: 1, borderColor: 'divider', borderRadius: 1 }}>
              <IconButton
                onClick={() => setViewMode('grid')}
                color={viewMode === 'grid' ? 'primary' : 'default'}
                size="small"
              >
                <ViewModule />
              </IconButton>
              <IconButton
                onClick={() => setViewMode('list')}
                color={viewMode === 'list' ? 'primary' : 'default'}
                size="small"
              >
                <ViewList />
              </IconButton>
            </Box>
            
            {/* Filter Button */}
            {isMobile && (
              <IconButton
                onClick={() => setFilterDrawerOpen(true)}
                color="primary"
              >
                <FilterList />
              </IconButton>
            )}
          </Box>
        </Box>

        <Grid container spacing={3}>
          {/* Filters Sidebar */}
          {!isMobile && (
            <Grid item xs={12} md={3}>
              <Card>
                <FilterSection />
              </Card>
            </Grid>
          )}

          {/* Products Grid */}
          <Grid item xs={12} md={9}>
            {/* Sort and Results */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="body2" color="text.secondary">
                {t('showingResults', { count: allProducts.length })}
              </Typography>
              
              <FormControl size="small" sx={{ minWidth: 150 }}>
                <InputLabel>{t('sortBy')}</InputLabel>
                <Select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  label={t('sortBy')}
                >
                  {sortOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>

            {/* Products */}
            {currentProducts.length > 0 ? (
              <>
                <Grid container spacing={3}>
                  {currentProducts.map((product) => (
                    <Grid item xs={12} sm={6} lg={4} key={product.id}>
                      <ProductCard product={product} />
                    </Grid>
                  ))}
                </Grid>
                
                {/* Pagination */}
                {totalPages > 1 && (
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <Pagination
                      count={totalPages}
                      page={page}
                      onChange={(event, value) => setPage(value)}
                      color="primary"
                      size="large"
                    />
                  </Box>
                )}
              </>
            ) : (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                  {t('noResults')}
                </Typography>
                <Button
                  variant="outlined"
                  onClick={clearFilters}
                >
                  {t('clearFilters')}
                </Button>
              </Box>
            )}
          </Grid>
        </Grid>
      </Container>

      {/* Mobile Filter Drawer */}
      <Drawer
        anchor="right"
        open={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: 280,
          },
        }}
      >
        <FilterSection />
      </Drawer>
    </Box>
  );
};

export default Products; 