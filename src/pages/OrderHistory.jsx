import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Badge,
  Tabs,
  Tab,
  Paper,
  Alert,
  IconButton,
  Collapse,
} from '@mui/material';
import {
  ShoppingBag,
  LocalShipping,
  CheckCircle,
  Schedule,
  ExpandMore,
  ExpandLess,
  Receipt,
  Visibility,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store/store';
import { useNavigate } from 'react-router-dom';

const OrderHistory = () => {
  const { t } = useTranslation();
  const { orders, user, isAuthenticated } = useStore();
  const navigate = useNavigate();
  
  const [selectedTab, setSelectedTab] = useState(0);
  const [expandedOrder, setExpandedOrder] = useState(null);

  if (!isAuthenticated) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            {t('loginRequired')}
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            {t('loginToViewOrders')}
          </Typography>
          <Button variant="contained" onClick={() => navigate('/')}>
            {t('goToHome')}
          </Button>
        </Alert>
      </Container>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return 'success';
      case 'processing':
        return 'warning';
      case 'shipped':
        return 'info';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle />;
      case 'processing':
        return <Schedule />;
      case 'shipped':
        return <LocalShipping />;
      default:
        return <ShoppingBag />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'delivered':
        return t('delivered');
      case 'processing':
        return t('processing');
      case 'shipped':
        return t('shipped');
      case 'cancelled':
        return t('cancelled');
      default:
        return status;
    }
  };

  const filteredOrders = selectedTab === 0 
    ? orders 
    : orders.filter(order => order.status === ['delivered', 'processing', 'shipped'][selectedTab - 1]);

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  const toggleOrderExpansion = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {t('orderHistory')}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {t('orderHistoryDescription')}
        </Typography>
      </Box>

      <Paper sx={{ mb: 3 }}>
        <Tabs
          value={selectedTab}
          onChange={handleTabChange}
          variant="fullWidth"
        >
          <Tab label={t('allOrders')} />
          <Tab label={t('delivered')} />
          <Tab label={t('processing')} />
          <Tab label={t('shipped')} />
        </Tabs>
      </Paper>

      {filteredOrders.length === 0 ? (
        <Alert severity="info">
          <Typography variant="h6" gutterBottom>
            {t('noOrdersFound')}
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            {t('noOrdersDescription')}
          </Typography>
          <Button variant="contained" onClick={() => navigate('/products')}>
            {t('startShopping')}
          </Button>
        </Alert>
      ) : (
        <Grid container spacing={3}>
          {filteredOrders.map((order) => (
            <Grid item xs={12} key={order.id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box>
                      <Typography variant="h6" gutterBottom>
                        {t('order')} #{order.id}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(order.date).toLocaleDateString()}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Chip
                        icon={getStatusIcon(order.status)}
                        label={getStatusText(order.status)}
                        color={getStatusColor(order.status)}
                        variant="outlined"
                      />
                      <IconButton
                        onClick={() => toggleOrderExpansion(order.id)}
                        size="small"
                      >
                        {expandedOrder === order.id ? <ExpandLess /> : <ExpandMore />}
                      </IconButton>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      {order.items.length} {t('items')}
                    </Typography>
                    <Typography variant="h6" color="primary">
                      {t('currency')} {order.total.toFixed(2)}
                    </Typography>
                  </Box>

                  <Collapse in={expandedOrder === order.id}>
                    <Divider sx={{ my: 2 }} />
                    
                    <Typography variant="subtitle1" gutterBottom>
                      {t('orderItems')}
                    </Typography>
                    
                    <List dense>
                      {order.items.map((item, index) => (
                        <ListItem key={index} sx={{ px: 0 }}>
                          <ListItemAvatar>
                            <Avatar>
                              <ShoppingBag />
                            </Avatar>
                          </ListItemAvatar>
                          <ListItemText
                            primary={t(item.name)}
                            secondary={`${t('quantity')}: ${item.quantity} | ${t('currency')} ${item.price.toFixed(2)}`}
                          />
                          <Typography variant="body2" color="primary">
                            {t('currency')} {(item.price * item.quantity).toFixed(2)}
                          </Typography>
                        </ListItem>
                      ))}
                    </List>

                    <Divider sx={{ my: 2 }} />
                    
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <Typography variant="subtitle2" gutterBottom>
                          {t('shippingAddress')}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {order.shippingAddress}
                        </Typography>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <Typography variant="subtitle2" gutterBottom>
                          {t('trackingNumber')}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {order.trackingNumber}
                        </Typography>
                      </Grid>
                    </Grid>

                    <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
                      <Button
                        variant="outlined"
                        startIcon={<Receipt />}
                        size="small"
                      >
                        {t('downloadInvoice')}
                      </Button>
                      <Button
                        variant="outlined"
                        startIcon={<Visibility />}
                        size="small"
                      >
                        {t('trackOrder')}
                      </Button>
                    </Box>
                  </Collapse>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default OrderHistory; 