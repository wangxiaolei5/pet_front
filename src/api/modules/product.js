import request from '../../utils/http';

export const productApi = {
  productCategories: () => request({ url: '/products/categories' }),
  products: (params = {}) => request({ url: '/products', data: params }),
  productDetail: (id) => request({ url: `/products/${id}` }),
  recommendations: (limit = 10) =>
    request({
      url: '/products/recommendations',
      auth: true,
      data: { limit }
    })
};
