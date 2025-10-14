import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Paper, 
  InputBase, 
  IconButton, 
  Box,
  alpha 
} from '@mui/material';
import { Search as SearchIcon, Tune } from '@mui/icons-material';

const SearchBox = ({ placeholder = "Search for products, brands and more...", width = '100%' }) => {
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/search?q=${encodeURIComponent(keyword)}`);
    } else {
      navigate('/products');
    }
  };

  return (
    <Paper
      component="form"
      onSubmit={submitHandler}
      sx={{ 
        p: '2px 4px', 
        display: 'flex', 
        alignItems: 'center', 
        width: width,
        borderRadius: 3,
        bgcolor: alpha('#000', 0.05),
        border: '1px solid',
        borderColor: alpha('#000', 0.1),
        transition: 'all 0.3s ease',
        '&:hover': {
          bgcolor: alpha('#000', 0.08),
          borderColor: alpha('#000', 0.2),
        },
        '&:focus-within': {
          bgcolor: '#ffffff',
          borderColor: 'primary.main',
          boxShadow: '0 0 0 3px rgba(37, 99, 235, 0.1)',
        }
      }}
    >
      <InputBase
        sx={{ 
          ml: 2, 
          flex: 1,
          fontSize: '0.95rem',
          fontWeight: 500,
          '& input::placeholder': {
            color: alpha('#000', 0.5),
            opacity: 1,
          }
        }}
        placeholder={placeholder}
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <IconButton 
        type="submit" 
        sx={{ 
          p: '10px',
          color: 'primary.main',
          '&:hover': {
            bgcolor: alpha('#2563eb', 0.1),
          }
        }}
      >
        <SearchIcon />
      </IconButton>
      <Box
        sx={{
          width: '1px',
          height: 24,
          bgcolor: alpha('#000', 0.1),
          mx: 0.5
        }}
      />
      <IconButton 
        sx={{ 
          p: '10px',
          color: alpha('#000', 0.5),
          '&:hover': {
            bgcolor: alpha('#000', 0.05),
          }
        }}
      >
        <Tune fontSize="small" />
      </IconButton>
    </Paper>
  );
};

export default SearchBox;