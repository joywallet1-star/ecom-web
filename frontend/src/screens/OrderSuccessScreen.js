import React from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Button,
  Box,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Divider,
  Alert,
} from '@mui/material';
import { CheckCircle, ShoppingBag, Home, LocalShipping } from '@mui/icons-material';

const OrderSuccessScreen = () => {
  // In a real app, you would get the order ID from URL params or Redux store
  const orderId = 'ORD' + Math.random().toString(36).substr(2, 9).toUpperCase();

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
        <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
        
        <Typography variant="h3" component="h1" gutterBottom color="success.main">
          Order Placed Successfully!
        </Typography>
        
        <Typography variant="h6" gutterBottom sx={{ mb: 3, color: 'text.secondary' }}>
          Thank you for your purchase. Your order has been confirmed.
        </Typography>

        <Alert severity="success" sx={{ mb: 3 }}>
          <Typography variant="body1" fontWeight="bold">
            Order Confirmed: #{orderId}
          </Typography>
          <Typography variant="body2">
            You will receive an email confirmation shortly.
          </Typography>
        </Alert>

        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Box display="flex" alignItems="center" mb={2}>
              <LocalShipping sx={{ mr: 1 }} />
              <Typography variant="h6">What to Expect Next</Typography>
            </Box>
            <List>
              <ListItem>
                <ListItemText 
                  primary="Order Confirmation Email"
                  secondary="You'll receive an email with all order details within 15 minutes"
                />
              </ListItem>
              <ListItem>
                <ListItemText 
                  primary="Order Processing"
                  secondary="We're preparing your order for shipment (1-2 business days)"
                />
              </ListItem>
              <ListItem>
                <ListItemText 
                  primary="Shipping"
                  secondary="Expected delivery: 3-5 business days"
                />
              </ListItem>
              <ListItem>
                <ListItemText 
                  primary="Tracking Information"
                  secondary="You'll receive tracking details once your order ships"
                />
              </ListItem>
            </List>
          </CardContent>
        </Card>

        <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
          <Button
            variant="contained"
            color="primary"
            size="large"
            component={Link}
            to="/"
            startIcon={<Home />}
            sx={{ minWidth: 200 }}
          >
            Continue Shopping
          </Button>
          <Button
            variant="outlined"
            color="primary"
            size="large"
            component={Link}
            to="/myorders"
            startIcon={<ShoppingBag />}
            sx={{ minWidth: 200 }}
          >
            View My Orders
          </Button>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Typography variant="body2" color="text.secondary">
          Need help with your order? <Link to="/contact" style={{ color: 'primary.main', textDecoration: 'none' }}>Contact our support team</Link>
        </Typography>
      </Paper>
    </Container>
  );
};

export default OrderSuccessScreen;