import request from '../../utils/http';

export const addressApi = {
  addresses: () => request({ url: '/addresses', auth: true }),
  createAddress: (payload) =>
    request({
      url: '/addresses',
      method: 'POST',
      auth: true,
      data: payload
    }),
  updateAddress: (id, payload) =>
    request({
      url: `/addresses/${id}`,
      method: 'PUT',
      auth: true,
      data: payload
    }),
  deleteAddress: (id) =>
    request({
      url: `/addresses/${id}`,
      method: 'DELETE',
      auth: true
    }),
  importWechatAddress: (payload) =>
    request({
      url: '/addresses/import-wechat',
      method: 'POST',
      auth: true,
      data: payload
    })
};
