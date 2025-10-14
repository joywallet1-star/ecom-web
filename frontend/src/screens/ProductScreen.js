import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
  Rating,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  Breadcrumbs,
  Chip,
} from '@mui/material';
import { Home, ShoppingCart, ArrowBack, Inventory } from '@mui/icons-material';
import { listProductDetails } from '../actions/productActions';
import { addToCart } from '../actions/cartActions';
import Loader from '../components/Loader';
import Message from '../components/Message';

const ProductScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [qty, setQty] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);

  const productDetails = useSelector((state) => state.productDetails);
  const { loading, error, product } = productDetails;

  console.log('Product ID from URL:', id); // Debug log

  useEffect(() => {
    if (id) {
      dispatch(listProductDetails(id));
    }
  }, [dispatch, id]);

  const addToCartHandler = () => {
    if (product) {
      dispatch(addToCart(product, qty));
      alert(`${product.name} added to cart!`);
    }
  };

  const buyNowHandler = () => {
    if (product) {
      dispatch(addToCart(product, qty));
      navigate('/cart');
    }
  };

  // Show error if no ID
  if (!id) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Message severity="error">Product ID is missing from the URL</Message>
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => navigate(-1)}
          sx={{ mt: 2 }}
        >
          Go Back
        </Button>
      </Container>
    );
  }

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Message severity="error">{error}</Message>
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => navigate(-1)}
          sx={{ mt: 2 }}
        >
          Go Back
        </Button>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Message severity="warning">Product not found</Message>
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => navigate(-1)}
          sx={{ mt: 2 }}
        >
          Go Back
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <Button component={Link} to="/" startIcon={<Home />} color="inherit">
          Home
        </Button>
        <Button 
          component={Link} 
          to="/products" 
          color="inherit"
        >
          Products
        </Button>
        <Typography color="text.primary">
          {product.name}
        </Typography>
      </Breadcrumbs>

      <Grid container spacing={4}>
        {/* Product Images */}
        <Grid item xs={12} md={6}>
          <Card sx={{ mb: 2 }}>
            <CardMedia
              component="img"
              height="400"
              image={product.images && product.images[imageIndex] ? product.images[imageIndex] : 'https://via.placeholder.com/400x400?text=No+Image'}
              alt={product.name}
              sx={{ 
                objectFit: 'contain', 
                p: 2, 
                bgcolor: '#f8f9fa',
                width: '100%'
              }}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x400?text=No+Image';
              }}
            />
          </Card>
          
          {/* Thumbnail Images */}
          {product.images && product.images.length > 1 && (
            <Box display="flex" gap={1} sx={{ overflowX: 'auto' }}>
              {product.images.map((img, index) => (
                <Card 
                  key={index}
                  sx={{ 
                    cursor: 'pointer',
                    border: imageIndex === index ? 2 : 1,
                    borderColor: imageIndex === index ? 'primary.main' : 'grey.300',
                    minWidth: 80
                  }}
                  onClick={() => setImageIndex(index)}
                >
                  <CardMedia
                    component="img"
                    height="60"
                    image={img}
                    alt={`${product.name} ${index + 1}`}
                    sx={{ objectFit: 'contain', p: 0.5 }}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/80x80?text=Image';
                    }}
                  />
                </Card>
              ))}
            </Box>
          )}
        </Grid>

        {/* Product Details */}
        <Grid item xs={12} md={6}>
          <CardContent>
            <Typography variant="h4" component="h1" gutterBottom>
              {product.name}
            </Typography>

            <Box display="flex" alignItems="center" mb={2}>
              <Rating value={product.rating || 0} readOnly precision={0.1} />
              <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                ({product.numReviews || 0} reviews)
              </Typography>
            </Box>

            <Typography variant="h3" color="primary" gutterBottom>
              ${product.price}
            </Typography>

            <Box display="flex" gap={1} mb={2}>
              <Chip label={product.category} color="primary" variant="outlined" />
              <Chip label={product.brand} color="secondary" variant="outlined" />
            </Box>

            <Typography variant="body1" paragraph sx={{ lineHeight: 1.6, mb: 3 }}>
              {product.description}
            </Typography>

            <Box mb={3}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Inventory />
                Product Details
              </Typography>
              <Box sx={{ pl: 2 }}>
                <Typography variant="body2" sx={{ mb: 0.5 }}>
                  <strong>Brand:</strong> {product.brand}
                </Typography>
                <Typography variant="body2" sx={{ mb: 0.5 }}>
                  <strong>Category:</strong> {product.category}
                </Typography>
                <Typography variant="body2" sx={{ mb: 0.5 }}>
                  <strong>SKU:</strong> {product._id}
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    mb: 0.5,
                    color: product.countInStock > 0 ? 'success.main' : 'error.main',
                    fontWeight: 'bold'
                  }}
                >
                  <strong>Status:</strong> {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                </Typography>
              </Box>
            </Box>

            {product.countInStock > 0 ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <FormControl sx={{ minWidth: 80 }}>
                  <InputLabel>Qty</InputLabel>
                  <Select
                    value={qty}
                    label="Qty"
                    onChange={(e) => setQty(Number(e.target.value))}
                  >
                    {[...Array(Math.min(product.countInStock, 10)).keys()].map((x) => (
                      <MenuItem key={x + 1} value={x + 1}>
                        {x + 1}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <Box display="flex" gap={1} sx={{ flexGrow: 1 }}>
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    startIcon={<ShoppingCart />}
                    onClick={addToCartHandler}
                    sx={{ flex: 1 }}
                  >
                    Add to Cart
                  </Button>
                  <Button
                    variant="outlined"
                    color="primary"
                    size="large"
                    onClick={buyNowHandler}
                    sx={{ flex: 1 }}
                  >
                    Buy Now
                  </Button>
                </Box>
              </Box>
            ) : (
              <Alert severity="warning" sx={{ mb: 2 }}>
                This product is currently out of stock. Check back later!
              </Alert>
            )}

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <Box mb={3}>
                <Typography variant="h6" gutterBottom>
                  Key Features:
                </Typography>
                <Box component="ul" sx={{ pl: 2 }}>
                  {product.features.map((feature, index) => (
                    <li key={index}>
                      <Typography variant="body2">{feature}</Typography>
                    </li>
                  ))}
                </Box>
              </Box>
            )}

            {/* Shipping Info */}
            <Alert severity="info">
              <Typography variant="body2">
                <strong>Free Shipping</strong> on orders over $100. 
                <strong> Easy Returns</strong> within 30 days.
              </Typography>
            </Alert>
          </CardContent>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProductScreen;