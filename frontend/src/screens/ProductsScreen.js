import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Rating,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Pagination,
  Chip,
  Breadcrumbs,
  Alert,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Home,
  FilterList,
  ViewModule,
  FavoriteBorder,
  Favorite,
  FlashOn,
  LocalShipping,
  Star,
} from '@mui/icons-material';
import { listProducts, listCategories, listBrands } from '../actions/productActions';
import Loader from '../components/Loader';
import Message from '../components/Message';

const ProductsScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [filters, setFilters] = useState({
    category: 'all',
    brand: 'all',
    minPrice: 0,
    maxPrice: 1000,
    rating: 0,
    sort: '-createdAt',
    page: 1,
  });

  const [wishlist, setWishlist] = useState(new Set());

  const productList = useSelector((state) => state.productList);
  const { loading, error, products, totalPages, categories = [], brands = [] } = productList;

  // Load categories and brands on component mount
  useEffect(() => {
    dispatch(listCategories());
    dispatch(listBrands());
  }, [dispatch]);

  // Load products when filters change
  useEffect(() => {
    const queryParams = new URLSearchParams({
      ...filters,
      page: filters.page
    }).toString();
    
    dispatch(listProducts(`?${queryParams}`));
  }, [dispatch, filters]);

  const handleFilterChange = (filter, value) => {
    setFilters(prev => ({ ...prev, [filter]: value, page: 1 }));
  };

  const clearFilters = () => {
    setFilters({
      category: 'all',
      brand: 'all',
      minPrice: 0,
      maxPrice: 1000,
      rating: 0,
      sort: '-createdAt',
      page: 1,
    });
  };

  const handleProductClick = (productId) => {
    if (productId && productId !== 'undefined') {
      navigate(`/product/${productId}`);
    } else {
      console.error('Invalid product ID:', productId);
    }
  };

  const toggleWishlist = (productId, event) => {
    event.stopPropagation();
    setWishlist(prev => {
      const newWishlist = new Set(prev);
      if (newWishlist.has(productId)) {
        newWishlist.delete(productId);
      } else {
        newWishlist.add(productId);
      }
      return newWishlist;
    });
  };

  const getDiscountBadge = (product) => {
    // Simulate discount for demo (you can replace with actual discount logic)
    const discounts = [10, 15, 20, 25, 30, 40, 50];
    const randomDiscount = discounts[Math.floor(Math.random() * discounts.length)];
    return Math.random() > 0.7 ? randomDiscount : 0;
  };

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: 3 }}>
      <Container maxWidth="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs sx={{ mb: 4 }}>
          <Button 
            component={Button} 
            onClick={() => navigate('/')}
            startIcon={<Home />} 
            color="inherit"
            sx={{ fontWeight: 600 }}
          >
            Home
          </Button>
          <Typography 
            color="text.primary" 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1,
              fontWeight: 600 
            }}
          >
            <FilterList />
            All Products
          </Typography>
        </Breadcrumbs>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box>
            <Typography variant="h3" component="h1" sx={{ fontWeight: 800, mb: 1 }}>
              Discover Products
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Find exactly what you're looking for
            </Typography>
          </Box>
          
          {/* Results Count */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Chip 
              icon={<ViewModule />} 
              label={`${products?.length || 0} products`} 
              variant="outlined"
              sx={{ fontWeight: 600 }}
            />
          </Box>
        </Box>

        <Grid container spacing={4}>
          {/* Filters Sidebar */}
          <Grid item xs={12} md={3}>
            <Card sx={{ p: 3, position: 'sticky', top: 100 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h5" sx={{ display: 'flex', alignItems: 'center', gap: 1, fontWeight: 700 }}>
                  <FilterList />
                  Filters
                </Typography>
                <Button 
                  variant="outlined" 
                  size="small" 
                  onClick={clearFilters}
                  sx={{ fontWeight: 600 }}
                >
                  Clear All
                </Button>
              </Box>
              
              {/* Category Filter */}
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel sx={{ fontWeight: 600 }}>Category</InputLabel>
                <Select
                  value={filters.category}
                  label="Category"
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                >
                  <MenuItem value="all">All Categories</MenuItem>
                  {categories.map(cat => (
                    <MenuItem key={cat} value={cat} sx={{ fontWeight: 500 }}>
                      {cat}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Brand Filter */}
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel sx={{ fontWeight: 600 }}>Brand</InputLabel>
                <Select
                  value={filters.brand}
                  label="Brand"
                  onChange={(e) => handleFilterChange('brand', e.target.value)}
                >
                  <MenuItem value="all">All Brands</MenuItem>
                  {brands.map(brand => (
                    <MenuItem key={brand} value={brand} sx={{ fontWeight: 500 }}>
                      {brand}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {/* Price Filter */}
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Price Range
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  ${filters.minPrice} - ${filters.maxPrice}
                </Typography>
                <Slider
                  value={[filters.minPrice, filters.maxPrice]}
                  onChange={(_, newValue) => {
                    setFilters(prev => ({ 
                      ...prev, 
                      minPrice: newValue[0], 
                      maxPrice: newValue[1] 
                    }));
                  }}
                  valueLabelDisplay="auto"
                  min={0}
                  max={1000}
                  sx={{ mt: 2 }}
                />
              </Box>

              {/* Rating Filter */}
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel sx={{ fontWeight: 600 }}>Minimum Rating</InputLabel>
                <Select
                  value={filters.rating}
                  label="Minimum Rating"
                  onChange={(e) => handleFilterChange('rating', e.target.value)}
                >
                  <MenuItem value={0}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Star sx={{ color: 'text.secondary' }} />
                      <Typography>Any Rating</Typography>
                    </Box>
                  </MenuItem>
                  <MenuItem value={4}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Rating value={4} readOnly size="small" />
                      <Typography>4+ Stars</Typography>
                    </Box>
                  </MenuItem>
                  <MenuItem value={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Rating value={3} readOnly size="small" />
                      <Typography>3+ Stars</Typography>
                    </Box>
                  </MenuItem>
                  <MenuItem value={2}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Rating value={2} readOnly size="small" />
                      <Typography>2+ Stars</Typography>
                    </Box>
                  </MenuItem>
                  <MenuItem value={1}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Rating value={1} readOnly size="small" />
                      <Typography>1+ Stars</Typography>
                    </Box>
                  </MenuItem>
                </Select>
              </FormControl>

              {/* Sort Options */}
              <FormControl fullWidth>
                <InputLabel sx={{ fontWeight: 600 }}>Sort By</InputLabel>
                <Select
                  value={filters.sort}
                  label="Sort By"
                  onChange={(e) => handleFilterChange('sort', e.target.value)}
                >
                  <MenuItem value="name">Name A-Z</MenuItem>
                  <MenuItem value="-name">Name Z-A</MenuItem>
                  <MenuItem value="price">Price: Low to High</MenuItem>
                  <MenuItem value="-price">Price: High to Low</MenuItem>
                  <MenuItem value="-rating">Highest Rated</MenuItem>
                  <MenuItem value="-createdAt">Newest First</MenuItem>
                </Select>
              </FormControl>
            </Card>

            {/* Active Filters */}
            {(filters.category !== 'all' || filters.brand !== 'all' || filters.rating > 0) && (
              <Card sx={{ p: 2, mt: 2, bgcolor: 'primary.light' }}>
                <Typography variant="subtitle1" gutterBottom color="primary.main" sx={{ fontWeight: 600 }}>
                  Active Filters:
                </Typography>
                <Box display="flex" flexWrap="wrap" gap={1}>
                  {filters.category !== 'all' && (
                    <Chip 
                      label={`Category: ${filters.category}`} 
                      onDelete={() => handleFilterChange('category', 'all')}
                      color="primary"
                      sx={{ fontWeight: 600 }}
                    />
                  )}
                  {filters.brand !== 'all' && (
                    <Chip 
                      label={`Brand: ${filters.brand}`} 
                      onDelete={() => handleFilterChange('brand', 'all')}
                      color="primary"
                      sx={{ fontWeight: 600 }}
                    />
                  )}
                  {filters.rating > 0 && (
                    <Chip 
                      label={`Rating: ${filters.rating}+`} 
                      onDelete={() => handleFilterChange('rating', 0)}
                      color="primary"
                      sx={{ fontWeight: 600 }}
                    />
                  )}
                </Box>
              </Card>
            )}
          </Grid>

          {/* Products Grid */}
          <Grid item xs={12} md={9}>
            {loading ? (
              <Loader />
            ) : error ? (
              <Message severity="error">{error}</Message>
            ) : (
              <>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
                  <Typography variant="h6" color="text.secondary">
                    Showing {products?.length || 0} of {productList.totalProducts || 0} products
                  </Typography>
                  
                  {/* Quick Actions */}
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Chip 
                      icon={<LocalShipping />} 
                      label="Free Shipping" 
                      variant="outlined"
                      size="small"
                    />
                    <Chip 
                      label="In Stock" 
                      color="success"
                      variant="outlined"
                      size="small"
                    />
                  </Box>
                </Box>

                {products?.length === 0 ? (
                  <Alert 
                    severity="info" 
                    sx={{ 
                      textAlign: 'center', 
                      py: 6,
                      borderRadius: 3,
                      '& .MuiAlert-message': {
                        width: '100%'
                      }
                    }}
                  >
                    <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                      No products found
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                      Try adjusting your filters or search for different products.
                    </Typography>
                    <Button 
                      variant="contained" 
                      onClick={clearFilters}
                      startIcon={<FilterList />}
                    >
                      Clear All Filters
                    </Button>
                  </Alert>
                ) : (
                  <>
                    <Grid container spacing={3}>
                      {products.map((product) => {
                        const discount = getDiscountBadge(product);
                        const originalPrice = discount > 0 ? (product.price / (1 - discount / 100)).toFixed(2) : null;

                        return (
                          <Grid item key={product._id} xs={12} sm={6} md={4} lg={3}>
                            <Card 
                              sx={{ 
                                height: '100%', 
                                display: 'flex', 
                                flexDirection: 'column',
                                position: 'relative',
                                overflow: 'visible',
                              }}
                            >
                              {/* Wishlist Button */}
                              <Tooltip title={wishlist.has(product._id) ? "Remove from wishlist" : "Add to wishlist"}>
                                <IconButton
                                  onClick={(e) => toggleWishlist(product._id, e)}
                                  sx={{
                                    position: 'absolute',
                                    top: 8,
                                    right: 8,
                                    zIndex: 2,
                                    bgcolor: 'background.paper',
                                    boxShadow: 2,
                                    '&:hover': {
                                      bgcolor: 'background.paper',
                                      transform: 'scale(1.1)',
                                    },
                                  }}
                                >
                                  {wishlist.has(product._id) ? (
                                    <Favorite sx={{ color: 'error.main' }} />
                                  ) : (
                                    <FavoriteBorder />
                                  )}
                                </IconButton>
                              </Tooltip>

                              {/* Discount Badge */}
                              {discount > 0 && (
                                <Box
                                  sx={{
                                    position: 'absolute',
                                    top: 8,
                                    left: 8,
                                    zIndex: 2,
                                    bgcolor: 'error.main',
                                    color: 'white',
                                    px: 1.5,
                                    py: 0.5,
                                    borderRadius: 2,
                                    fontSize: '0.75rem',
                                    fontWeight: 700,
                                  }}
                                >
                                  -{discount}%
                                </Box>
                              )}

                              {/* Product Image */}
                              <Box sx={{ position: 'relative', cursor: 'pointer' }} onClick={() => handleProductClick(product._id)}>
                                <CardMedia
                                  component="img"
                                  height="220"
                                  image={product.images && product.images[0] ? product.images[0] : 'https://via.placeholder.com/300x300?text=No+Image'}
                                  alt={product.name}
                                  sx={{ 
                                    objectFit: 'cover',
                                    bgcolor: '#f8fafc'
                                  }}
                                  onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
                                  }}
                                />
                                {product.countInStock === 0 && (
                                  <Box
                                    sx={{
                                      position: 'absolute',
                                      bottom: 0,
                                      left: 0,
                                      right: 0,
                                      bgcolor: 'rgba(0,0,0,0.7)',
                                      color: 'white',
                                      textAlign: 'center',
                                      py: 1,
                                      fontSize: '0.875rem',
                                      fontWeight: 600,
                                    }}
                                  >
                                    Out of Stock
                                  </Box>
                                )}
                              </Box>

                              <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                                {/* Product Title */}
                                <Typography 
                                  variant="h6" 
                                  component="h3"
                                  sx={{ 
                                    fontWeight: 600,
                                    mb: 1,
                                    height: '48px',
                                    overflow: 'hidden',
                                    display: '-webkit-box',
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: 'vertical',
                                    cursor: 'pointer'
                                  }}
                                  onClick={() => handleProductClick(product._id)}
                                >
                                  {product.name}
                                </Typography>
                                
                                {/* Rating */}
                                <Box display="flex" alignItems="center" mb={1}>
                                  <Rating value={product.rating || 0} readOnly size="small" />
                                  <Typography variant="body2" color="text.secondary" sx={{ ml: 1, fontWeight: 500 }}>
                                    ({product.numReviews || 0})
                                  </Typography>
                                </Box>
                                
                                {/* Category */}
                                <Chip 
                                  label={product.category} 
                                  size="small" 
                                  color="primary" 
                                  variant="outlined"
                                  sx={{ mb: 2, fontWeight: 500 }}
                                />
                                
                                {/* Price */}
                                <Box sx={{ mb: 2, mt: 'auto' }}>
                                  {discount > 0 ? (
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                                      <Typography variant="h5" color="primary" sx={{ fontWeight: 700 }}>
                                        ${product.price}
                                      </Typography>
                                      <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                                        ${originalPrice}
                                      </Typography>
                                    </Box>
                                  ) : (
                                    <Typography variant="h5" color="primary" sx={{ fontWeight: 700, mb: 0.5 }}>
                                      ${product.price}
                                    </Typography>
                                  )}
                                  
                                  <Typography 
                                    variant="body2" 
                                    color={product.countInStock > 0 ? 'success.main' : 'error.main'}
                                    sx={{ fontWeight: 600 }}
                                  >
                                    {product.countInStock > 0 ? 
                                      `${product.countInStock} in stock` : 
                                      'Out of stock'
                                    }
                                  </Typography>
                                </Box>
                                
                                {/* Action Button */}
                                <Button
                                  variant="contained"
                                  fullWidth
                                  onClick={() => handleProductClick(product._id)}
                                  disabled={product.countInStock === 0}
                                  startIcon={<FlashOn />}
                                  sx={{
                                    fontWeight: 600,
                                    background: product.countInStock > 0 ? 
                                      'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)' : 
                                      'grey.400',
                                    '&:hover': {
                                      background: product.countInStock > 0 ? 
                                        'linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)' : 
                                        'grey.400',
                                    }
                                  }}
                                >
                                  {product.countInStock === 0 ? 'Out of Stock' : 'View Details'}
                                </Button>
                              </CardContent>
                            </Card>
                          </Grid>
                        );
                      })}
                    </Grid>

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <Box display="flex" justifyContent="center" mt={6}>
                        <Pagination
                          count={totalPages}
                          page={filters.page}
                          onChange={(_, value) => handleFilterChange('page', value)}
                          color="primary"
                          size="large"
                          sx={{
                            '& .MuiPaginationItem-root': {
                              fontWeight: 600,
                              borderRadius: 2,
                            }
                          }}
                        />
                      </Box>
                    )}
                  </>
                )}
              </>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ProductsScreen;