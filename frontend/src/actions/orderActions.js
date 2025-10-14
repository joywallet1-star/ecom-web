import axios from 'axios';
import { clearCartItems } from './cartActions';

const API_URL = 'https://ecom-web-1-q44z.onrender.com/api';

// Create Order
export const createOrder = (order) => async (dispatch, getState) => {
  try {
    console.log('Creating order:', order); // Debug log
    
    dispatch({
      type: 'ORDER_CREATE_REQUEST',
    });

    const {
      userLogin: { userInfo },
    } = getState();

    if (!userInfo || !userInfo.token) {
      throw new Error('User not authenticated');
    }

    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userInfo.token}`,
      },
    };

    const { data } = await axios.post(`${API_URL}/orders`, order, config);

    console.log('Order created successfully:', data); // Debug log

    dispatch({
      type: 'ORDER_CREATE_SUCCESS',
      payload: data,
    });

    // Clear cart after successful order
    dispatch(clearCartItems());
    
  } catch (error) {
    console.error('Order creation error:', error); // Debug log
    
    dispatch({
      type: 'ORDER_CREATE_FAIL',
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};

// Get Order Details
export const getOrderDetails = (id) => async (dispatch, getState) => {
  try {
    dispatch({
      type: 'ORDER_DETAILS_REQUEST',
    });

    const {
      userLogin: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    };

    const { data } = await axios.get(`${API_URL}/orders/${id}`, config);

    dispatch({
      type: 'ORDER_DETAILS_SUCCESS',
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: 'ORDER_DETAILS_FAIL',
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};

// Get My Orders
export const listMyOrders = () => async (dispatch, getState) => {
  try {
    dispatch({
      type: 'ORDER_LIST_MY_REQUEST',
    });

    const {
      userLogin: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    };

    const { data } = await axios.get(`${API_URL}/orders/myorders`, config);

    dispatch({
      type: 'ORDER_LIST_MY_SUCCESS',
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: 'ORDER_LIST_MY_FAIL',
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};