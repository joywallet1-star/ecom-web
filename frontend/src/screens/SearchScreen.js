import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, Link } from 'react-router-dom';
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
} from '@mui/material';
import { listProducts } from '../actions/productActions';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { Home, Whatshot } from '@mui/icons-material';

const SearchScreen = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  
  const [filters, setFilters] = useState({
    category: 'all',
    brand: 'all',
    minPrice: 0,
    maxPrice: 1000,
    rating: 0,
    sort: '-createdAt',
    page: 1
  });

  const productList = useSelector((state) => state.productList);
  const { loading, error, products, totalPages, categories = [], brands = [] } = productList;

  const searchTerm = searchParams.get('q') || '';

  useEffect(() => {
    const queryParams = new URLSearchParams({
      ...filters,
      keyword: searchTerm,
      page: filters.page
    }).toString();
    
    dispatch(listProducts(`?${queryParams}`));
  }, [dispatch, searchTerm, filters]);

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
      page: 1
    });
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <Button component={Link} to="/" startIcon={<Home />} color="inherit">
          Home
        </Button>
        <Typography color="text.primary" sx={{ display: 'flex', alignItems: 'center' }}>
          <Whatshot sx={{ mr: 0.5 }} />
          Search Results
        </Typography>
      </Breadcrumbs>

      <Typography variant="h4" gutterBottom>
        {searchTerm ? `Search: "${searchTerm}"` : 'All Products'}
      </Typography>

      <Grid container spacing={3}>
        {/* Filters Sidebar */}
        <Grid item xs={12} md={3}>
          <Card sx={{ p: 2, position: 'sticky', top: 100 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6">Filters</Typography>
              <Button size="small" onClick={clearFilters}>
                Clear All
              </Button>
            </Box>
            
            {/* Category Filter */}
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Category</InputLabel>
              <Select
                value={filters.category}
                label="Category"
                onChange={(e) => handleFilterChange('category', e.target.value)}
              >
                <MenuItem value="all">All Categories</MenuItem>
                {categories.map(cat => (
                  <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Brand Filter */}
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Brand</InputLabel>
              <Select
                value={filters.brand}
                label="Brand"
                onChange={(e) => handleFilterChange('brand', e.target.value)}
              >
                <MenuItem value="all">All Brands</MenuItem>
                {brands.map(brand => (
                  <MenuItem key={brand} value={brand}>{brand}</MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* Price Filter */}
            <Box sx={{ mb: 2 }}>
              <Typography gutterBottom>Price Range: ${filters.minPrice} - ${filters.maxPrice}</Typography>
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
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Minimum Rating</InputLabel>
              <Select
                value={filters.rating}
                label="Minimum Rating"
                onChange={(e) => handleFilterChange('rating', e.target.value)}
              >
                <MenuItem value={0}>Any Rating</MenuItem>
                <MenuItem value={4}>4+ Stars</MenuItem>
                <MenuItem value={3}>3+ Stars</MenuItem>
                <MenuItem value={2}>2+ Stars</MenuItem>
                <MenuItem value={1}>1+ Stars</MenuItem>
              </Select>
            </FormControl>

            {/* Sort Options */}
            <FormControl fullWidth>
              <InputLabel>Sort By</InputLabel>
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
        </Grid>

        {/* Products Grid */}
        <Grid item xs={12} md={9}>
          {loading ? (
            <Loader />
          ) : error ? (
            <Message severity="error">{error}</Message>
          ) : (
            <>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" color="text.secondary">
                  {products.length} of {productList.totalProducts || 0} products
                </Typography>
                
                {/* Active Filters */}
                <Box>
                  {filters.category !== 'all' && (
                    <Chip 
                      label={`Category: ${filters.category}`} 
                      onDelete={() => handleFilterChange('category', 'all')}
                      sx={{ mr: 1 }}
                    />
                  )}
                  {filters.brand !== 'all' && (
                    <Chip 
                      label={`Brand: ${filters.brand}`} 
                      onDelete={() => handleFilterChange('brand', 'all')}
                      sx={{ mr: 1 }}
                    />
                  )}
                  {filters.rating > 0 && (
                    <Chip 
                      label={`Rating: ${filters.rating}+`} 
                      onDelete={() => handleFilterChange('rating', 0)}
                      sx={{ mr: 1 }}
                    />
                  )}
                </Box>
              </Box>

              <Grid container spacing={3}>
                {products.map((product) => (
                  <Grid item key={product._id} xs={12} sm={6} md={4}>
                    <Card sx={{ 
                      height: '100%', 
                      display: 'flex', 
                      flexDirection: 'column',
                      transition: 'transform 0.2s, box-shadow 0.2s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: 4
                      }
                    }}>
                      <CardMedia
                        component="img"
                        height="200"
                        image={product.images[0]}
                        alt={product.name}
                        sx={{ objectFit: 'contain', p: 1, bgcolor: '#f8f9fa' }}
                      />
                      <CardContent sx={{ flexGrow: 1 }}>
                        <Typography 
                          gutterBottom 
                          variant="h6" 
                          component="h2"
                          sx={{ 
                            height: '64px',
                            overflow: 'hidden',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical'
                          }}
                        >
                          {product.name}
                        </Typography>
                        
                        <Box display="flex" alignItems="center" mb={1}>
                          <Rating value={product.rating} readOnly size="small" />
                          <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                            ({product.numReviews})
                          </Typography>
                        </Box>
                        
                        <Chip 
                          label={product.category} 
                          size="small" 
                          color="primary" 
                          variant="outlined"
                          sx={{ mb: 1 }}
                        />
                        
                        <Typography variant="h5" color="primary" gutterBottom>
                          ${product.price}
                        </Typography>
                        
                        <Button
                          variant="contained"
                          color="primary"
                          fullWidth
                          component={Link}
                          to={`/product/${product._id}`}
                          disabled={product.countInStock === 0}
                        >
                          {product.countInStock === 0 ? 'Out of Stock' : 'View Details'}
                        </Button>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>

              {/* Pagination */}
              {totalPages > 1 && (
                <Box display="flex" justifyContent="center" mt={4}>
                  <Pagination
                    count={totalPages}
                    page={filters.page}
                    onChange={(_, value) => handleFilterChange('page', value)}
                    color="primary"
                    size="large"
                  />
                </Box>
              )}

              {products.length === 0 && (
                <Box textAlign="center" py={8}>
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    No products found
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Try adjusting your search terms or filters
                  </Typography>
                </Box>
              )}
            </>
          )}
        </Grid>
      </Grid>
    </Container>
  );
};

export default SearchScreen;