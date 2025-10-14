import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  TextField, 
  Button,
  Box,
  Tab,
  Tabs,
  Alert,
  CircularProgress,
  Divider,
  List,
  ListItem,
  ListItemText,
  Paper,
} from '@mui/material';
import { Person, ShoppingBag, Favorite, Edit } from '@mui/icons-material';
import { updateUserProfile } from '../actions/userActions';
import Message from '../components/Message';
import Loader from '../components/Loader';

const ProfileScreen = () => {
  const [tabValue, setTabValue] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [message, setMessage] = useState('');

  const dispatch = useDispatch();

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const userUpdate = useSelector((state) => state.userUpdate);
  const { loading, error, success } = userUpdate;

  useEffect(() => {
    if (userInfo) {
      setFormData({
        name: userInfo.name,
        email: userInfo.email,
        password: '',
        confirmPassword: '',
      });
    }
  }, [userInfo]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match');
    } else {
      dispatch(updateUserProfile({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      }));
      setMessage('');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        My Account
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" mb={2}>
                <Person sx={{ mr: 1 }} />
                <Typography variant="h6">Account</Typography>
              </Box>
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                orientation="vertical"
              >
                <Tab icon={<Person />} label="Profile" />
                <Tab icon={<ShoppingBag />} label="Orders" />
                <Tab icon={<Favorite />} label="Wishlist" />
              </Tabs>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={9}>
          <Card>
            <CardContent>
              {tabValue === 0 && (
                <Box>
                  <Box display="flex" alignItems="center" mb={3}>
                    <Edit sx={{ mr: 1 }} />
                    <Typography variant="h5">Edit Profile</Typography>
                  </Box>

                  {message && <Alert severity="error" sx={{ mb: 2 }}>{message}</Alert>}
                  {error && <Message severity="error">{error}</Message>}
                  {success && <Alert severity="success" sx={{ mb: 2 }}>Profile Updated Successfully!</Alert>}

                  <Box component="form" onSubmit={handleSubmit}>
                    <Grid container spacing={2}>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Full Name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="New Password"
                          name="password"
                          type="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="Leave blank to keep current password"
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Confirm Password"
                          name="confirmPassword"
                          type="password"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          placeholder="Leave blank to keep current password"
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Button 
                          type="submit" 
                          variant="contained" 
                          color="primary"
                          disabled={loading}
                        >
                          {loading ? <CircularProgress size={24} /> : 'Update Profile'}
                        </Button>
                      </Grid>
                    </Grid>
                  </Box>

                  <Divider sx={{ my: 3 }} />

                  {/* User Info Display */}
                  <Typography variant="h6" gutterBottom>
                    Account Information
                  </Typography>
                  <Paper elevation={1} sx={{ p: 2 }}>
                    <List>
                      <ListItem>
                        <ListItemText 
                          primary="Name" 
                          secondary={userInfo?.name || 'Not set'} 
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Email" 
                          secondary={userInfo?.email || 'Not set'} 
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Member Since" 
                          secondary={userInfo?.createdAt ? new Date(userInfo.createdAt).toLocaleDateString() : 'N/A'} 
                        />
                      </ListItem>
                      {userInfo?.isAdmin && (
                        <ListItem>
                          <ListItemText 
                            primary="Role" 
                            secondary="Administrator" 
                            sx={{ color: 'primary.main' }}
                          />
                        </ListItem>
                      )}
                    </List>
                  </Paper>
                </Box>
              )}

              {tabValue === 1 && (
                <Box>
                  <Box display="flex" alignItems="center" mb={3}>
                    <ShoppingBag sx={{ mr: 1 }} />
                    <Typography variant="h5">Order History</Typography>
                  </Box>
                  
                  <Paper elevation={1} sx={{ p: 3, textAlign: 'center' }}>
                    <ShoppingBag sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                      No Orders Yet
                    </Typography>
                    <Typography variant="body1" color="text.secondary" paragraph>
                      Your order history will appear here once you start shopping.
                    </Typography>
                    <Button 
                      variant="contained" 
                      color="primary"
                      href="/"
                    >
                      Start Shopping
                    </Button>
                  </Paper>
                </Box>
              )}

              {tabValue === 2 && (
                <Box>
                  <Box display="flex" alignItems="center" mb={3}>
                    <Favorite sx={{ mr: 1 }} />
                    <Typography variant="h5">My Wishlist</Typography>
                  </Box>
                  
                  <Paper elevation={1} sx={{ p: 3, textAlign: 'center' }}>
                    <Favorite sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                      Your Wishlist is Empty
                    </Typography>
                    <Typography variant="body1" color="text.secondary" paragraph>
                      Save items you love to your wishlist. Review them anytime and easily move them to your bag.
                    </Typography>
                    <Button 
                      variant="contained" 
                      color="primary"
                      href="/"
                    >
                      Start Shopping
                    </Button>
                  </Paper>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProfileScreen;