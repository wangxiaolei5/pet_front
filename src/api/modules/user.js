import request from '../../utils/http';

export const userApi = {
  health: () => request({ url: '/health' }),
  me: () => request({ url: '/users/me', auth: true }),
  bindPhone: (phone) =>
    request({
      url: '/users/bind-phone',
      method: 'POST',
      auth: true,
      data: { phone }
    }),
  getHealthConsent: () => request({ url: '/users/me/health-consent', auth: true }),
  setHealthConsent: (authorized) =>
    request({
      url: '/users/me/health-consent',
      method: 'POST',
      auth: true,
      data: { authorized }
    })
};
