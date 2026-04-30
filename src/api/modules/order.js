import request from '../../utils/http';

export const orderApi = {
  createOrder: (payload) =>
    request({
      url: '/orders',
      method: 'POST',
      auth: true,
      data: payload
    }),
  orderList: () => request({ url: '/orders', auth: true }),
  orderLogistics: (id) => request({ url: `/orders/${id}/logistics`, auth: true }),
  orderPrepay: (id) => request({ url: `/orders/${id}/prepay`, method: 'POST', auth: true }),
  orderConfirmReceived: (id) =>
    request({
      url: `/orders/${id}/confirm-received`,
      method: 'POST',
      auth: true
    }),
  orderCancel: (id) => request({ url: `/orders/${id}/cancel`, method: 'POST', auth: true })
};
