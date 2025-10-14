import axios from 'axios';

const API_URL = 'https://ecom-web-1-q44z.onrender.com/api';

// List Products with search and filters
export const listProducts = (queryParams = '') => async (dispatch) => {
  try {
    dispatch({ type: 'PRODUCT_LIST_REQUEST' });

    const { data } = await axios.get(
      `${API_URL}/products${queryParams}`
    );

    dispatch({
      type: 'PRODUCT_LIST_SUCCESS',
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: 'PRODUCT_LIST_FAIL',
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};

// Get Product Details
export const listProductDetails = (id) => async (dispatch) => {
  try {
    dispatch({ type: 'PRODUCT_DETAILS_REQUEST' });

    const { data } = await axios.get(`${API_URL}/products/${id}`);

    dispatch({
      type: 'PRODUCT_DETAILS_SUCCESS',
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: 'PRODUCT_DETAILS_FAIL',
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};

// Get Categories
export const listCategories = () => async (dispatch) => {
  try {
    dispatch({ type: 'CATEGORY_LIST_REQUEST' });

    const { data } = await axios.get(`${API_URL}/products/categories`);

    dispatch({
      type: 'CATEGORY_LIST_SUCCESS',
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: 'CATEGORY_LIST_FAIL',
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};

// Get Brands
export const listBrands = () => async (dispatch) => {
  try {
    dispatch({ type: 'BRAND_LIST_REQUEST' });

    const { data } = await axios.get(`${API_URL}/products/brands`);

    dispatch({
      type: 'BRAND_LIST_SUCCESS',
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: 'BRAND_LIST_FAIL',
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};