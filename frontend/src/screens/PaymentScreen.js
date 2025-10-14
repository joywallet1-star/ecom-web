import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Typography,
  Box,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
  Alert,
} from '@mui/material';
import { savePaymentMethod } from '../actions/cartActions';
import { LocalAtm, CreditCard } from '@mui/icons-material';

const steps = ['Shipping', 'Payment', 'Place Order'];

const PaymentScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  const [paymentMethod, setPaymentMethod] = useState('COD');

  // Redirect if no shipping address
  if (!shippingAddress.address) {
    navigate('/shipping');
  }

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(paymentMethod));
    navigate('/placeorder');
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
      <Stepper activeStep={1} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Payment Method
        </Typography>

        <Alert severity="info" sx={{ mb: 3 }}>
          Choose your preferred payment method to complete the order
        </Alert>

        <Box component="form" onSubmit={submitHandler}>
          <FormControl component="fieldset" sx={{ width: '100%', mb: 3 }}>
            <FormLabel component="legend" sx={{ mb: 2, fontWeight: 'bold' }}>
              Select Payment Method
            </FormLabel>
            <RadioGroup
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <Card 
                sx={{ 
                  mb: 2, 
                  border: paymentMethod === 'COD' ? 2 : 1,
                  borderColor: paymentMethod === 'COD' ? 'primary.main' : 'grey.300',
                  bgcolor: paymentMethod === 'COD' ? 'primary.light' : 'background.paper'
                }}
              >
                <CardContent>
                  <FormControlLabel 
                    value="COD" 
                    control={<Radio />} 
                    label={
                      <Box display="flex" alignItems="center">
                        <LocalAtm sx={{ mr: 1, color: 'primary.main' }} />
                        <Typography variant="h6">Cash on Delivery (COD)</Typography>
                      </Box>
                    }
                  />
                  <Typography variant="body2" color="text.secondary" sx={{ ml: 4 }}>
                    Pay when you receive your order. Additional charges may apply.
                  </Typography>
                </CardContent>
              </Card>

              <Card 
                sx={{ 
                  border: paymentMethod === 'Card' ? 2 : 1,
                  borderColor: paymentMethod === 'Card' ? 'primary.main' : 'grey.300',
                  opacity: 0.6
                }}
              >
                <CardContent>
                  <FormControlLabel 
                    value="Card" 
                    control={<Radio />} 
                    disabled
                    label={
                      <Box display="flex" alignItems="center">
                        <CreditCard sx={{ mr: 1 }} />
                        <Typography variant="h6">Credit/Debit Card</Typography>
                      </Box>
                    }
                  />
                  <Typography variant="body2" color="text.secondary" sx={{ ml: 4 }}>
                    Online payment gateway integration in progress
                  </Typography>
                </CardContent>
              </Card>

              <Card 
                sx={{ 
                  border: paymentMethod === 'PayPal' ? 2 : 1,
                  borderColor: paymentMethod === 'PayPal' ? 'primary.main' : 'grey.300',
                  opacity: 0.6
                }}
              >
                <CardContent>
                  <FormControlLabel 
                    value="PayPal" 
                    control={<Radio />} 
                    disabled
                    label={
                      <Box display="flex" alignItems="center">
                        <CreditCard sx={{ mr: 1 }} />
                        <Typography variant="h6">PayPal</Typography>
                      </Box>
                    }
                  />
                  <Typography variant="body2" color="text.secondary" sx={{ ml: 4 }}>
                    PayPal integration coming soon
                  </Typography>
                </CardContent>
              </Card>
            </RadioGroup>
          </FormControl>

          <Box display="flex" gap={2}>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => navigate('/shipping')}
            >
              Back
            </Button>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
            >
              Continue to Review Order
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default PaymentScreen;