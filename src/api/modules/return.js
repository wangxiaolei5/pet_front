import request from '../../utils/http';

export const returnApi = {
  returnApply: (payload) =>
    request({
      url: '/returns/apply',
      method: 'POST',
      auth: true,
      data: payload
    }),
  returnList: (status) =>
    request({
      url: '/returns',
      auth: true,
      data: status ? { status } : undefined
    }),
  returnDetail: (id) => request({ url: `/returns/${id}`, auth: true }),
  returnCancel: (id) =>
    request({
      url: `/returns/${id}/cancel`,
      method: 'POST',
      auth: true
    })
};
