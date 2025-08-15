import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  Divider,
  useTheme,
  useMediaQuery,
  Alert,
  Stepper,
  Step,
  StepLabel,
} from '@mui/material';
import {
  ShoppingCart,
  LocalShipping,
  Payment,
  CheckCircle,
  ArrowBack,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/store';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  
  const { cart, cartTotal, clearCart } = useStore();

  const [activeStep, setActiveStep] = useState(0);
  const [shippingData, setShippingData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const steps = [
    { label: t('cart'), icon: <ShoppingCart /> },
    { label: t('shipping'), icon: <LocalShipping /> },
    { label: t('payment'), icon: <Payment /> },
    { label: t('confirmation'), icon: <CheckCircle /> },
  ];

  const cities = [
    'Cairo',
    'Giza',
    'Alexandria',
    'Sharm El Sheikh',
    'Hurghada',
    'Luxor',
    'Aswan',
    'Port Said',
    'Suez',
    'Ismailia',
  ];

  const handleShippingChange = (field, value) => {
    setShippingData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = () => {
    if (activeStep === 0) {
      // Validate cart
      if (cart.length === 0) {
        toast.error(t('cartEmpty'));
        return;
      }
    } else if (activeStep === 1) {
      // Validate shipping
      if (!shippingData.firstName || !shippingData.lastName || !shippingData.email || 
          !shippingData.phone || !shippingData.address || !shippingData.city) {
        toast.error(t('fillAllRequiredFields'));
        return;
      }
    }
    
    setActiveStep(prev => prev + 1);
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  const handlePlaceOrder = async () => {
    setIsSubmitting(true);
    
    // Simulate order placement
    setTimeout(() => {
      toast.success(t('orderPlaced'));
      clearCart();
      setActiveStep(3);
      setIsSubmitting(false);
    }, 2000);
  };

  const renderCartStep = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
        {t('orderSummary')}
      </Typography>
      
      <Card sx={{ mb: 3 }}>
        <CardContent>
          {cart.map((item) => (
            <Box key={item.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Box>
                <Typography variant="body1" fontWeight={600}>
                  {t(item.name)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {t('quantity')}: {item.quantity} x {t('currency')} {item.price.toFixed(2)}
                </Typography>
              </Box>
              <Typography variant="body1" fontWeight={600}>
                {t('currency')} {(item.price * item.quantity).toFixed(2)}
              </Typography>
            </Box>
          ))}
          
          <Divider sx={{ my: 2 }} />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body1">{t('subtotal')}</Typography>
            <Typography variant="body1">{t('currency')} {cartTotal.toFixed(2)}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body1">{t('shipping')}</Typography>
            <Typography variant="body1" color="success.main">{t('free')}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="h6" fontWeight={600}>{t('total')}</Typography>
            <Typography variant="h6" color="primary" fontWeight={600}>
              {t('currency')} {cartTotal.toFixed(2)}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderShippingStep = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
        {t('shippingAddress')}
      </Typography>
      
      <Card>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={t('firstName')}
                value={shippingData.firstName}
                onChange={(e) => handleShippingChange('firstName', e.target.value)}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={t('lastName')}
                value={shippingData.lastName}
                onChange={(e) => handleShippingChange('lastName', e.target.value)}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={t('email')}
                type="email"
                value={shippingData.email}
                onChange={(e) => handleShippingChange('email', e.target.value)}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={t('phone')}
                value={shippingData.phone}
                onChange={(e) => handleShippingChange('phone', e.target.value)}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label={t('address')}
                multiline
                rows={2}
                value={shippingData.address}
                onChange={(e) => handleShippingChange('address', e.target.value)}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>{t('city')}</InputLabel>
                <Select
                  value={shippingData.city}
                  onChange={(e) => handleShippingChange('city', e.target.value)}
                  label={t('city')}
                >
                  {cities.map((city) => (
                    <MenuItem key={city} value={city}>
                      {city}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label={t('postalCode')}
                value={shippingData.postalCode}
                onChange={(e) => handleShippingChange('postalCode', e.target.value)}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label={t('deliveryNotes')}
                multiline
                rows={3}
                value={shippingData.notes}
                onChange={(e) => handleShippingChange('notes', e.target.value)}
                placeholder={t('deliveryNotesPlaceholder')}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderPaymentStep = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
        {t('paymentMethod')}
      </Typography>
      
      <Card>
        <CardContent>
          <FormControl component="fieldset">
            <FormLabel component="legend">{t('selectPaymentMethod')}</FormLabel>
            <RadioGroup
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <FormControlLabel
                value="cash"
                control={<Radio />}
                label={t('cashOnDelivery')}
              />
              <FormControlLabel
                value="card"
                control={<Radio />}
                label={t('creditCard')}
              />
              <FormControlLabel
                value="bank"
                control={<Radio />}
                label={t('bankTransfer')}
              />
            </RadioGroup>
          </FormControl>
          
          {paymentMethod === 'card' && (
            <Box sx={{ mt: 3 }}>
              <Typography variant="h6" sx={{ mb: 2 }}>
                {t('cardDetails')}
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label={t('cardNumber')}
                    placeholder="1234 5678 9012 3456"
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label={t('expiryDate')}
                    placeholder="MM/YY"
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    fullWidth
                    label={t('cvv')}
                    placeholder="123"
                  />
                </Grid>
              </Grid>
            </Box>
          )}
          
          {paymentMethod === 'bank' && (
            <Alert severity="info" sx={{ mt: 3 }}>
              <Typography variant="body2">
                {t('bankTransferInfo')}
              </Typography>
            </Alert>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderConfirmationStep = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 3 }} />
        <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
          {t('orderConfirmation')}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          {t('orderConfirmationMessage')}
        </Typography>
        <Button
          component={Link}
          to="/"
          variant="contained"
          size="large"
          sx={{ px: 4, py: 1.5 }}
        >
          {t('continueShopping')}
        </Button>
      </Box>
    </motion.div>
  );

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return renderCartStep();
      case 1:
        return renderShippingStep();
      case 2:
        return renderPaymentStep();
      case 3:
        return renderConfirmationStep();
      default:
        return null;
    }
  };

  if (cart.length === 0 && activeStep !== 3) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h4" sx={{ mb: 2 }}>
            {t('cartEmpty')}
          </Typography>
          <Button
            component={Link}
            to="/products"
            variant="contained"
            size="large"
          >
            {t('continueShopping')}
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Stepper */}
      <Box sx={{ mb: 4 }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((step, index) => (
            <Step key={index}>
              <StepLabel icon={step.icon}>
                {step.label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>

      {/* Step Content */}
      <Grid container spacing={4}>
        <Grid item xs={12} lg={8}>
          {renderStepContent()}
        </Grid>
        
        {/* Order Summary Sidebar */}
        {activeStep < 3 && (
          <Grid item xs={12} lg={4}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card sx={{ p: 3, position: 'sticky', top: 20 }}>
                <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                  {t('orderSummary')}
                </Typography>
                
                {cart.map((item) => (
                  <Box key={item.id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">
                      {t(item.name)} x {item.quantity}
                    </Typography>
                    <Typography variant="body2">
                      {t('currency')} {(item.price * item.quantity).toFixed(2)}
                    </Typography>
                  </Box>
                ))}
                
                <Divider sx={{ my: 2 }} />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body1">{t('subtotal')}</Typography>
                  <Typography variant="body1">{t('currency')} {cartTotal.toFixed(2)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body1">{t('shipping')}</Typography>
                  <Typography variant="body1" color="success.main">{t('free')}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="h6" fontWeight={600}>{t('total')}</Typography>
                  <Typography variant="h6" color="primary" fontWeight={600}>
                    {t('currency')} {cartTotal.toFixed(2)}
                  </Typography>
                </Box>
              </Card>
            </motion.div>
          </Grid>
        )}
      </Grid>

      {/* Navigation Buttons */}
      {activeStep < 3 && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            startIcon={<ArrowBack />}
          >
            {t('back')}
          </Button>
          
          <Button
            variant="contained"
            onClick={activeStep === 2 ? handlePlaceOrder : handleNext}
            disabled={isSubmitting}
            sx={{ px: 4 }}
          >
            {isSubmitting ? t('processing') : 
             activeStep === 2 ? t('placeOrder') : t('next')}
          </Button>
        </Box>
      )}
    </Container>
  );
};

export default Checkout; 