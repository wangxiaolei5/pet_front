import request from '../../utils/http';

export const cartApi = {
  cartList: () => request({ url: '/cart', auth: true }),
  cartAdd: (productId, quantity = 1) =>
    request({
      url: '/cart/items',
      method: 'POST',
      auth: true,
      data: { productId, quantity }
    }),
  cartUpdate: (id, payload) =>
    request({
      url: `/cart/items/${id}`,
      method: 'PUT',
      auth: true,
      data: payload
    }),
  cartDelete: (id) =>
    request({
      url: `/cart/items/${id}`,
      method: 'DELETE',
      auth: true
    })
};
