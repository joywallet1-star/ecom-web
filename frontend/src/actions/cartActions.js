import axios from 'axios';

const API_URL = 'https://ecom-web-1-q44z.onrender.com/api';

// Add to Cart
export const addToCart = (product, qty) => async (dispatch, getState) => {
  dispatch({
    type: 'CART_ADD_ITEM',
    payload: {
      product: product._id,
      name: product.name,
      image: product.images[0],
      price: product.price,
      countInStock: product.countInStock,
      qty,
    },
  });

  localStorage.setItem('cartItems', JSON.stringify(getState().cart.cartItems));
};

// Remove from Cart
export const removeFromCart = (id) => async (dispatch, getState) => {
  dispatch({
    type: 'CART_REMOVE_ITEM',
    payload: id,
  });

  localStorage.setItem('cartItems', JSON.stringify(getState().cart.cartItems));
};

// Save Shipping Address
export const saveShippingAddress = (data) => (dispatch) => {
  dispatch({
    type: 'CART_SAVE_SHIPPING_ADDRESS',
    payload: data,
  });

  localStorage.setItem('shippingAddress', JSON.stringify(data));
};

// Save Payment Method
export const savePaymentMethod = (data) => (dispatch) => {
  dispatch({
    type: 'CART_SAVE_PAYMENT_METHOD',
    payload: data,
  });

  localStorage.setItem('paymentMethod', JSON.stringify(data));
};

// Clear Cart Items
export const clearCartItems = () => (dispatch) => {
  dispatch({
    type: 'CART_CLEAR_ITEMS',
  });

  localStorage.removeItem('cartItems');
};