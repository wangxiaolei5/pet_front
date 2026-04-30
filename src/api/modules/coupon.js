import request from '../../utils/http';

export const couponApi = {
  couponAvailable: () => request({ url: '/coupons/available', auth: true }),
  couponReceive: (id) =>
    request({
      url: `/coupons/receive/${id}`,
      method: 'POST',
      auth: true
    }),
  couponMine: (status) =>
    request({
      url: '/coupons/mine',
      auth: true,
      data: status ? { status } : undefined
    })
};
