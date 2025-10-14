export const productListReducer = (state = { products: [] }, action) => {
  switch (action.type) {
    case 'PRODUCT_LIST_REQUEST':
      return { loading: true, products: [] };
    case 'PRODUCT_LIST_SUCCESS':
      return { 
        loading: false, 
        products: action.payload.products,
        totalPages: action.payload.totalPages,
        currentPage: action.payload.currentPage,
        totalProducts: action.payload.totalProducts,
        categories: action.payload.categories,
        brands: action.payload.brands,
      };
    case 'PRODUCT_LIST_FAIL':
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

export const productDetailsReducer = (state = { product: {} }, action) => {
  switch (action.type) {
    case 'PRODUCT_DETAILS_REQUEST':
      return { loading: true, ...state };
    case 'PRODUCT_DETAILS_SUCCESS':
      return { loading: false, product: action.payload };
    case 'PRODUCT_DETAILS_FAIL':
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

export const categoryListReducer = (state = { categories: [] }, action) => {
  switch (action.type) {
    case 'CATEGORY_LIST_REQUEST':
      return { loading: true, categories: [] };
    case 'CATEGORY_LIST_SUCCESS':
      return { loading: false, categories: action.payload };
    case 'CATEGORY_LIST_FAIL':
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};

export const brandListReducer = (state = { brands: [] }, action) => {
  switch (action.type) {
    case 'BRAND_LIST_REQUEST':
      return { loading: true, brands: [] };
    case 'BRAND_LIST_SUCCESS':
      return { loading: false, brands: action.payload };
    case 'BRAND_LIST_FAIL':
      return { loading: false, error: action.payload };
    default:
      return state;
  }
};