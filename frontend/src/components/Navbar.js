import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  useTheme,
  Menu,
  MenuItem,
  Avatar,
  Container,
} from '@mui/material';
import {
  ShoppingBag,
  Menu as MenuIcon,
  Search,
  Store,
  Home,
  Person,
  Favorite,
  ShoppingCart,
  Logout,
  AdminPanelSettings,
} from '@mui/icons-material';
import { logout } from '../actions/userActions';
import SearchBox from './SearchBox';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  const logoutHandler = () => {
    dispatch(logout());
    setAnchorEl(null);
    navigate('/');
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const cartItemsCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const drawer = (
    <Box sx={{ textAlign: 'center', width: 280 }}>
      <Box sx={{ p: 2, borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
          🛍️ EliteShop
        </Typography>
      </Box>
      <List sx={{ p: 2 }}>
        <ListItem component={Link} to="/" disablePadding sx={{ mb: 1, borderRadius: 2 }}>
          <Button fullWidth startIcon={<Home />} sx={{ justifyContent: 'flex-start', py: 1.5 }}>
            Home
          </Button>
        </ListItem>
        <ListItem component={Link} to="/products" disablePadding sx={{ mb: 1, borderRadius: 2 }}>
          <Button fullWidth startIcon={<Store />} sx={{ justifyContent: 'flex-start', py: 1.5 }}>
            Products
          </Button>
        </ListItem>
        <ListItem component={Link} to="/cart" disablePadding sx={{ mb: 1, borderRadius: 2 }}>
          <Button fullWidth startIcon={<ShoppingCart />} sx={{ justifyContent: 'flex-start', py: 1.5 }}>
            Cart ({cartItemsCount})
          </Button>
        </ListItem>
        {userInfo ? (
          <>
            <ListItem component={Link} to="/profile" disablePadding sx={{ mb: 1, borderRadius: 2 }}>
              <Button fullWidth startIcon={<Person />} sx={{ justifyContent: 'flex-start', py: 1.5 }}>
                Profile
              </Button>
            </ListItem>
            <ListItem component={Link} to="/myorders" disablePadding sx={{ mb: 1, borderRadius: 2 }}>
              <Button fullWidth startIcon={<ShoppingBag />} sx={{ justifyContent: 'flex-start', py: 1.5 }}>
                My Orders
              </Button>
            </ListItem>
            {userInfo.isAdmin && (
              <ListItem component={Link} to="/admin" disablePadding sx={{ mb: 1, borderRadius: 2 }}>
                <Button fullWidth startIcon={<AdminPanelSettings />} sx={{ justifyContent: 'flex-start', py: 1.5 }}>
                  Admin
                </Button>
              </ListItem>
            )}
            <ListItem button onClick={logoutHandler} disablePadding sx={{ borderRadius: 2 }}>
              <Button fullWidth startIcon={<Logout />} sx={{ justifyContent: 'flex-start', py: 1.5, color: 'error.main' }}>
                Logout
              </Button>
            </ListItem>
          </>
        ) : (
          <ListItem component={Link} to="/login" disablePadding sx={{ borderRadius: 2 }}>
            <Button fullWidth startIcon={<Person />} sx={{ justifyContent: 'flex-start', py: 1.5 }}>
              Login
            </Button>
          </ListItem>
        )}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="sticky" elevation={0}>
        <Toolbar sx={{ py: 1 }}>
          <Container maxWidth="xl">
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              {/* Left Section - Logo & Navigation */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Typography
                  variant="h5"
                  component={Link}
                  to="/"
                  sx={{
                    textDecoration: 'none',
                    color: 'inherit',
                    fontWeight: 800,
                    background: 'linear-gradient(135deg, #fff 0%, #f0f9ff 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                  }}
                >
                  🛍️ EliteShop
                </Typography>

                {!isMobile && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Button 
                      component={Link} 
                      to="/" 
                      color="inherit"
                      startIcon={<Home />}
                      sx={{ fontWeight: 600 }}
                    >
                      Home
                    </Button>
                    <Button 
                      component={Link} 
                      to="/products" 
                      color="inherit"
                      startIcon={<Store />}
                      sx={{ fontWeight: 600 }}
                    >
                      Products
                    </Button>
                  </Box>
                )}
              </Box>

              {/* Center Section - Search */}
              {!isMobile && (
                <Box sx={{ flex: 1, maxWidth: 500, mx: 4 }}>
                  <SearchBox />
                </Box>
              )}

              {/* Right Section - Actions */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {!isMobile && (
                  <IconButton component={Link} to="/search" color="inherit">
                    <Search />
                  </IconButton>
                )}

                <IconButton component={Link} to="/cart" color="inherit">
                  <Badge badgeContent={cartItemsCount} color="secondary" sx={{ 
                    '& .MuiBadge-badge': { 
                      fontWeight: 'bold',
                      fontSize: '0.7rem'
                    } 
                  }}>
                    <ShoppingCart />
                  </Badge>
                </IconButton>

                {userInfo ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <IconButton 
                      onClick={handleProfileMenuOpen}
                      color="inherit"
                      sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: 1,
                        background: 'rgba(255,255,255,0.1)',
                        borderRadius: 3,
                        px: 1.5,
                        py: 0.5
                      }}
                    >
                      <Avatar sx={{ 
                        width: 32, 
                        height: 32, 
                        bgcolor: 'secondary.main',
                        fontWeight: 'bold'
                      }}>
                        {userInfo.name.charAt(0).toUpperCase()}
                      </Avatar>
                      <Typography variant="body2" sx={{ display: { xs: 'none', sm: 'block' } }}>
                        {userInfo.name.split(' ')[0]}
                      </Typography>
                    </IconButton>
                    
                    <Menu
                      anchorEl={anchorEl}
                      open={Boolean(anchorEl)}
                      onClose={handleMenuClose}
                      PaperProps={{
                        elevation: 3,
                        sx: {
                          borderRadius: 3,
                          mt: 1.5,
                          minWidth: 200,
                        }
                      }}
                    >
                      <MenuItem 
                        component={Link} 
                        to="/profile" 
                        onClick={handleMenuClose}
                        sx={{ borderRadius: 2, my: 0.5 }}
                      >
                        <ListItemIcon><Person /></ListItemIcon>
                        <ListItemText>Profile</ListItemText>
                      </MenuItem>
                      <MenuItem 
                        component={Link} 
                        to="/myorders" 
                        onClick={handleMenuClose}
                        sx={{ borderRadius: 2, my: 0.5 }}
                      >
                        <ListItemIcon><ShoppingBag /></ListItemIcon>
                        <ListItemText>My Orders</ListItemText>
                      </MenuItem>
                      {userInfo.isAdmin && (
                        <MenuItem 
                          component={Link} 
                          to="/admin" 
                          onClick={handleMenuClose}
                          sx={{ borderRadius: 2, my: 0.5 }}
                        >
                          <ListItemIcon><AdminPanelSettings /></ListItemIcon>
                          <ListItemText>Admin</ListItemText>
                        </MenuItem>
                      )}
                      <MenuItem 
                        onClick={logoutHandler}
                        sx={{ borderRadius: 2, my: 0.5, color: 'error.main' }}
                      >
                        <ListItemIcon><Logout sx={{ color: 'error.main' }} /></ListItemIcon>
                        <ListItemText>Logout</ListItemText>
                      </MenuItem>
                    </Menu>
                  </Box>
                ) : (
                  !isMobile && (
                    <Button 
                      component={Link} 
                      to="/login" 
                      variant="outlined" 
                      color="inherit"
                      startIcon={<Person />}
                      sx={{ 
                        borderColor: 'rgba(255,255,255,0.3)',
                        '&:hover': {
                          borderColor: 'rgba(255,255,255,0.5)',
                          bgcolor: 'rgba(255,255,255,0.1)'
                        }
                      }}
                    >
                      Login
                    </Button>
                  )
                )}

                {/* Mobile Menu Button */}
                <IconButton
                  color="inherit"
                  aria-label="open drawer"
                  edge="end"
                  onClick={handleDrawerToggle}
                  sx={{ ml: 1 }}
                >
                  <MenuIcon />
                </IconButton>
              </Box>
            </Box>

            {/* Mobile Search */}
            {isMobile && (
              <Box sx={{ mt: 2 }}>
                <SearchBox />
              </Box>
            )}
          </Container>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: 280,
            background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)'
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Navbar;