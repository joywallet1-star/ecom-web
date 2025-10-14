import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Button,
  Alert,
  Divider,
  List,
  ListItem,
  ListItemText,
  Chip,
} from '@mui/material';
import { ShoppingBag, History, AddShoppingCart } from '@mui/icons-material';
import { listMyOrders } from '../actions/orderActions';
import Loader from '../components/Loader';
import Message from '../components/Message';

const OrderHistoryScreen = () => {
  const dispatch = useDispatch();

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const orderListMy = useSelector((state) => state.orderListMy);
  const { loading, error, orders } = orderListMy;

  useEffect(() => {
    if (userInfo) {
      dispatch(listMyOrders());
    }
  }, [dispatch, userInfo]);

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get status chip color
  const getStatusColor = (order) => {
    if (order.isDelivered) return 'success';
    if (order.isPaid) return 'primary';
    return 'warning';
  };

  // Get status text
  const getStatusText = (order) => {
    if (order.isDelivered) return 'Delivered';
    if (order.isPaid) return 'Processing';
    return 'Pending';
  };

  if (!userInfo) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Alert severity="warning">
          Please <Link to="/login" style={{ color: 'inherit', textDecoration: 'underline' }}>log in</Link> to view your order history.
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" alignItems="center" mb={3}>
        <History sx={{ mr: 1, fontSize: 32 }} />
        <Typography variant="h4">Order History</Typography>
      </Box>

      {loading && <Loader />}
      {error && <Message severity="error">{error}</Message>}

      {!loading && orders && orders.length === 0 ? (
        <Paper elevation={2} sx={{ p: 4, textAlign: 'center' }}>
          <ShoppingBag sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h5" color="text.secondary" gutterBottom>
            No Orders Yet
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            You haven't placed any orders yet. Start shopping to see your order history here.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="large"
            component={Link}
            to="/"
            startIcon={<AddShoppingCart />}
          >
            Start Shopping
          </Button>
        </Paper>
      ) : (
        <Box>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            You have {orders?.length || 0} order(s)
          </Typography>

          {orders?.map((order) => (
            <Card key={order._id} sx={{ mb: 3, transition: 'all 0.2s', '&:hover': { boxShadow: 4 } }}>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      Order #{order._id}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Placed on {formatDate(order.createdAt)}
                    </Typography>
                  </Box>
                  <Box textAlign="right">
                    <Chip 
                      label={getStatusText(order)} 
                      color={getStatusColor(order)}
                      sx={{ mb: 1 }}
                    />
                    <Typography variant="h6" color="primary">
                      ${order.totalPrice?.toFixed(2)}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                {/* Order Items Preview */}
                <Typography variant="subtitle2" gutterBottom>
                  Items ({order.orderItems?.length}):
                </Typography>
                <List dense>
                  {order.orderItems?.slice(0, 3).map((item, index) => (
                    <ListItem key={index} sx={{ py: 0.5 }}>
                      <ListItemText
                        primary={
                          <Box display="flex" justifyContent="space-between">
                            <Typography variant="body2">
                              {item.qty} x {item.name}
                            </Typography>
                            <Typography variant="body2" fontWeight="medium">
                              ${(item.qty * item.price).toFixed(2)}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                  {order.orderItems?.length > 3 && (
                    <ListItem sx={{ py: 0.5 }}>
                      <Typography variant="body2" color="text.secondary">
                        ...and {order.orderItems.length - 3} more items
                      </Typography>
                    </ListItem>
                  )}
                </List>

                <Box display="flex" justifyContent="space-between" alignItems="center" mt={2}>
                  <Typography variant="body2" color="text.secondary">
                    Payment: {order.paymentMethod}
                  </Typography>
                  <Button
                    variant="outlined"
                    size="small"
                    component={Link}
                    to={`/order/${order._id}`}
                  >
                    View Details
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Container>
  );
};

export default OrderHistoryScreen;