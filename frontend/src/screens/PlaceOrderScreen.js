import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Divider,
  Alert,
  Chip,
  CircularProgress,
} from '@mui/material';
import { 
  ShoppingBag, 
  LocalShipping, 
  Payment, 
  CheckCircle,
  ArrowBack 
} from '@mui/icons-material';
import { createOrder } from '../actions/orderActions';
import Loader from '../components/Loader';
import Message from '../components/Message';

const steps = ['Shipping', 'Payment', 'Place Order'];

const PlaceOrderScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [orderAttempted, setOrderAttempted] = useState(false);

  const cart = useSelector((state) => state.cart);
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const orderCreate = useSelector((state) => state.orderCreate);
  const { order, success, error, loading } = orderCreate;

  // Calculate prices
  const itemsPrice = cart.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingPrice = itemsPrice > 100 ? 0 : 10;
  const taxPrice = Number((0.15 * itemsPrice).toFixed(2));
  const totalPrice = Number((itemsPrice + shippingPrice + taxPrice).toFixed(2));

  console.log('Cart items:', cart.cartItems);
  console.log('User info:', userInfo);
  console.log('Order create state:', orderCreate);

  useEffect(() => {
    if (success && order) {
      console.log('Order created successfully, navigating to:', `/order/${order._id}`);
      navigate(`/order/${order._id}`);
    }
  }, [navigate, success, order]);

  // Redirect if no payment method, shipping address, or user not logged in
  useEffect(() => {
    if (!userInfo) {
      navigate('/login?redirect=shipping');
      return;
    }
    
    if (!cart.shippingAddress?.address) {
      navigate('/shipping');
      return;
    }
    
    if (!cart.paymentMethod) {
      navigate('/payment');
      return;
    }
  }, [navigate, cart.shippingAddress, cart.paymentMethod, userInfo]);

  const placeOrderHandler = () => {
    console.log('Placing order with data:', {
      orderItems: cart.cartItems,
      shippingAddress: cart.shippingAddress,
      paymentMethod: cart.paymentMethod,
      itemsPrice,
      shippingPrice,
      taxPrice,
      totalPrice,
    });

    if (!userInfo) {
      alert('Please login to place an order');
      navigate('/login?redirect=placeorder');
      return;
    }

    setOrderAttempted(true);
    
    dispatch(createOrder({
      orderItems: cart.cartItems.map(item => ({
        name: item.name,
        qty: item.qty,
        image: item.image,
        price: item.price,
        product: item.product,
      })),
      shippingAddress: cart.shippingAddress,
      paymentMethod: cart.paymentMethod,
      itemsPrice: itemsPrice,
      shippingPrice: shippingPrice,
      taxPrice: taxPrice,
      totalPrice: totalPrice,
    }));
  };

  const goBackToPayment = () => {
    navigate('/payment');
  };

  const goBackToShipping = () => {
    navigate('/shipping');
  };

  // Show loading if redirecting
  if (!userInfo || !cart.shippingAddress?.address || !cart.paymentMethod) {
    return <Loader />;
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Stepper activeStep={2} sx={{ mb: 4 }}>
        {steps.map((label, index) => (
          <Step key={label}>
            <StepLabel 
              icon={
                index === 0 ? <LocalShipping /> : 
                index === 1 ? <Payment /> : 
                <CheckCircle />
              }
            >
              {label}
            </StepLabel>
          </Step>
        ))}
      </Stepper>

      <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mb: 4 }}>
        Review Your Order
      </Typography>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <Alert severity="info" sx={{ width: '100%', maxWidth: 400 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <CircularProgress size={20} />
              <Typography>Processing your order...</Typography>
            </Box>
          </Alert>
        </Box>
      )}

      {error && orderAttempted && (
        <Message severity="error" sx={{ mb: 3 }}>
          <Typography variant="body1" gutterBottom>
            <strong>Order Failed:</strong> {error}
          </Typography>
          <Typography variant="body2">
            Please check your information and try again.
          </Typography>
        </Message>
      )}

      {!userInfo && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          Please log in to place an order.
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Order Details */}
        <Grid item xs={12} md={8}>
          {/* Shipping Information */}
          <Card elevation={2} sx={{ mb: 3 }}>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LocalShipping />
                  Shipping Information
                </Typography>
                <Button 
                  size="small" 
                  onClick={goBackToShipping}
                  startIcon={<ArrowBack />}
                >
                  Change
                </Button>
              </Box>
              <Box sx={{ pl: 3 }}>
                <Typography><strong>Address:</strong> {cart.shippingAddress.address}</Typography>
                <Typography><strong>City:</strong> {cart.shippingAddress.city}</Typography>
                <Typography><strong>Postal Code:</strong> {cart.shippingAddress.postalCode}</Typography>
                <Typography><strong>Country:</strong> {cart.shippingAddress.country}</Typography>
              </Box>
            </CardContent>
          </Card>

          {/* Payment Method */}
          <Card elevation={2} sx={{ mb: 3 }}>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Payment />
                  Payment Method
                </Typography>
                <Button 
                  size="small" 
                  onClick={goBackToPayment}
                  startIcon={<ArrowBack />}
                >
                  Change
                </Button>
              </Box>
              <Box sx={{ pl: 3 }}>
                <Typography><strong>Method:</strong> {cart.paymentMethod}</Typography>
                {cart.paymentMethod === 'COD' && (
                  <Alert severity="info" sx={{ mt: 1, mb: 1 }}>
                    <Typography variant="body2">
                      You will pay when you receive your order. Cash only.
                    </Typography>
                  </Alert>
                )}
                <Chip 
                  label={cart.paymentMethod === 'COD' ? 'Cash on Delivery' : cart.paymentMethod} 
                  color="primary" 
                  variant="filled"
                  size="small"
                />
              </Box>
            </CardContent>
          </Card>

          {/* Order Items */}
          <Card elevation={2}>
            <CardContent>
              <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <ShoppingBag />
                Order Items ({cart.cartItems.length})
              </Typography>
              
              {cart.cartItems.length === 0 ? (
                <Alert severity="warning">
                  Your cart is empty. <Link to="/" style={{ color: 'inherit', textDecoration: 'underline' }}>Continue shopping</Link>
                </Alert>
              ) : (
                <List>
                  {cart.cartItems.map((item, index) => (
                    <ListItem key={`${item.product}-${index}`} divider sx={{ py: 2 }}>
                      <Grid container alignItems="center" spacing={2}>
                        <Grid item xs={2} sm={1}>
                          <img
                            src={item.image || '/images/placeholder.jpg'}
                            alt={item.name}
                            style={{ 
                              width: '50px', 
                              height: '50px', 
                              objectFit: 'cover',
                              borderRadius: '4px'
                            }}
                            onError={(e) => {
                              e.target.src = '/images/placeholder.jpg';
                            }}
                          />
                        </Grid>
                        <Grid item xs={6} sm={7}>
                          <Link 
                            to={`/product/${item.product}`} 
                            style={{ textDecoration: 'none', color: 'inherit' }}
                          >
                            <Typography variant="body1" fontWeight="medium">
                              {item.name}
                            </Typography>
                          </Link>
                          <Typography variant="body2" color="text.secondary">
                            Qty: {item.qty}
                          </Typography>
                          {item.countInStock < item.qty && (
                            <Alert severity="warning" sx={{ mt: 1, py: 0 }}>
                              Only {item.countInStock} in stock
                            </Alert>
                          )}
                        </Grid>
                        <Grid item xs={4} sm={4}>
                          <Typography variant="body1" align="right" fontWeight="bold">
                            ${(item.qty * item.price).toFixed(2)}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" align="right">
                            ${item.price} each
                          </Typography>
                        </Grid>
                      </Grid>
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Order Summary */}
        <Grid item xs={12} md={4}>
          <Card elevation={3} sx={{ position: 'sticky', top: 100 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CheckCircle />
                Order Summary
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="body2">Items ({cart.cartItems.length}):</Typography>
                  <Typography variant="body2">${itemsPrice.toFixed(2)}</Typography>
                </Box>
                
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="body2">Shipping:</Typography>
                  <Typography variant="body2">
                    {shippingPrice === 0 ? (
                      <Chip label="FREE" color="success" size="small" />
                    ) : (
                      `$${shippingPrice.toFixed(2)}`
                    )}
                  </Typography>
                </Box>
                
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="body2">Tax (15%):</Typography>
                  <Typography variant="body2">${taxPrice.toFixed(2)}</Typography>
                </Box>
                
                <Divider sx={{ my: 2 }} />
                
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="h6">Total:</Typography>
                  <Typography variant="h5" color="primary" fontWeight="bold">
                    ${totalPrice.toFixed(2)}
                  </Typography>
                </Box>

                {itemsPrice < 100 && (
                  <Alert severity="info" sx={{ mb: 2 }}>
                    Add ${(100 - itemsPrice).toFixed(2)} more for free shipping!
                  </Alert>
                )}
              </Box>

              <Button
                variant="contained"
                color="primary"
                fullWidth
                size="large"
                onClick={placeOrderHandler}
                disabled={cart.cartItems.length === 0 || loading || !userInfo}
                startIcon={loading ? <CircularProgress size={20} /> : <CheckCircle />}
                sx={{ 
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 'bold'
                }}
              >
                {loading ? 'Placing Order...' : `Place Order - $${totalPrice.toFixed(2)}`}
              </Button>

              {cart.cartItems.length === 0 && (
                <Alert severity="warning" sx={{ mt: 2 }}>
                  Your cart is empty
                </Alert>
              )}

              {!userInfo && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  Please log in to place an order
                </Alert>
              )}

              <Box sx={{ mt: 2, textAlign: 'center' }}>
                <Typography variant="caption" color="text.secondary">
                  By placing your order, you agree to our terms and conditions
                </Typography>
              </Box>

              {/* Security Badges */}
              <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center', gap: 1 }}>
                <Chip label="🔒 Secure Checkout" size="small" variant="outlined" />
                <Chip label="✓ SSL Encrypted" size="small" variant="outlined" />
              </Box>
            </CardContent>
          </Card>

          {/* Support Info */}
          <Card elevation={1} sx={{ mt: 2, bgcolor: 'background.default' }}>
            <CardContent>
              <Typography variant="body2" color="text.secondary" align="center">
                Need help? <Link to="/contact" style={{ color: 'primary.main' }}>Contact Support</Link>
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default PlaceOrderScreen;