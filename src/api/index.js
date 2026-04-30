import request from '../utils/http';
const withAdminKey = (adminKey) => ({ headers: { 'x-admin-key': adminKey || '' } });
const withHospitalToken = (hospitalToken) => ({ headers: { Authorization: `Bearer ${hospitalToken || ''}` } });
export const api = {
  health: () => request({ url: '/health' }),
  // user
  me: () => request({ url: '/users/me', auth: true }),
  bindPhone: (phone) => request({
    url: '/users/bind-phone',
    method: 'POST',
    auth: true,
    data: { phone }
  }),
  getHealthConsent: () => request({ url: '/users/me/health-consent', auth: true }),
  setHealthConsent: (authorized) => request({
    url: '/users/me/health-consent',
    method: 'POST',
    auth: true,
    data: { authorized }
  }),
  // product
  productCategories: () => request({ url: '/products/categories' }),
  products: (params = {}) => request({ url: '/products', data: params }),
  productDetail: (id) => request({ url: `/products/${id}` }),
  recommendations: (limit = 10) => request({
    url: '/products/recommendations',
    auth: true,
    data: { limit }
  }),
  // coupons
  couponAvailable: () => request({ url: '/coupons/available', auth: true }),
  couponReceive: (id) => request({ url: `/coupons/receive/${id}`, method: 'POST', auth: true }),
  couponMine: (status) => request({
    url: '/coupons/mine',
    auth: true,
    data: status ? { status } : undefined
  }),
  // cart
  cartList: () => request({ url: '/cart', auth: true }),
  cartAdd: (productId, quantity = 1) => request({ url: '/cart/items', method: 'POST', auth: true, data: { productId, quantity } }),
  cartUpdate: (id, payload) => request({ url: `/cart/items/${id}`, method: 'PUT', auth: true, data: payload }),
  cartDelete: (id) => request({ url: `/cart/items/${id}`, method: 'DELETE', auth: true }),
  // address
  addresses: () => request({ url: '/addresses', auth: true }),
  createAddress: (payload) => request({ url: '/addresses', method: 'POST', auth: true, data: payload }),
  updateAddress: (id, payload) => request({ url: `/addresses/${id}`, method: 'PUT', auth: true, data: payload }),
  deleteAddress: (id) => request({ url: `/addresses/${id}`, method: 'DELETE', auth: true }),
  importWechatAddress: (payload) => request({ url: '/addresses/import-wechat', method: 'POST', auth: true, data: payload }),
  // orders
  createOrder: (payload) => request({ url: '/orders', method: 'POST', auth: true, data: payload }),
  orderList: () => request({ url: '/orders', auth: true }),
  orderLogistics: (id) => request({ url: `/orders/${id}/logistics`, auth: true }),
  orderPrepay: (id) => request({ url: `/orders/${id}/prepay`, method: 'POST', auth: true }),
  orderConfirmReceived: (id) => request({ url: `/orders/${id}/confirm-received`, method: 'POST', auth: true }),
  orderCancel: (id) => request({ url: `/orders/${id}/cancel`, method: 'POST', auth: true }),
  // returns
  returnApply: (payload) => request({ url: '/returns/apply', method: 'POST', auth: true, data: payload }),
  returnList: (status) => request({ url: '/returns', auth: true, data: status ? { status } : undefined }),
  returnDetail: (id) => request({ url: `/returns/${id}`, auth: true }),
  returnCancel: (id) => request({ url: `/returns/${id}/cancel`, method: 'POST', auth: true }),
  // pet
  pets: () => request({ url: '/pets', auth: true }),
  createPet: (payload) => request({ url: '/pets', method: 'POST', auth: true, data: payload }),
  updatePet: (id, payload) => request({ url: `/pets/${id}`, method: 'PATCH', auth: true, data: payload }),
  deletePet: (id, reason) => request({ url: `/pets/${id}`, method: 'DELETE', auth: true, data: reason ? { reason } : undefined }),
  petAudits: (id) => request({ url: `/pets/${id}/audits`, auth: true }),
  // hospitals (user)
  hospitals: (params = {}) => request({ url: '/hospitals', data: params }),
  hospitalDetail: (id) => request({ url: `/hospitals/${id}` }),
  createAppointment: (payload) => request({ url: '/hospitals/appointments', method: 'POST', auth: true, data: payload }),
  appointmentList: () => request({ url: '/hospitals/appointments', auth: true }),
  // health reminders
  healthReminders: (status) => request({ url: '/health/reminders', auth: true, data: status ? { status } : undefined }),
  createReminder: (payload) => request({ url: '/health/reminders', method: 'POST', auth: true, data: payload }),
  doneReminder: (id) => request({ url: `/health/reminders/${id}/done`, method: 'POST', auth: true }),
  // admin/hospital tools
  createHospitalAccount: (adminKey, payload) => request({
    url: '/hospitals/admin/accounts',
    method: 'POST',
    data: payload,
    ...withAdminKey(adminKey)
  }),
  hospitalLogin: (payload) => request({
    url: '/hospital-auth/login',
    method: 'POST',
    data: payload
  }),
  hospitalPortalAppointments: (hospitalToken) => request({
    url: '/hospitals/portal/appointments',
    ...withHospitalToken(hospitalToken)
  }),
  hospitalPortalPet: (hospitalToken, petId) => request({
    url: `/hospitals/portal/pets/${petId}`,
    ...withHospitalToken(hospitalToken)
  }),
  hospitalSyncPetHealth: (hospitalToken, payload) => request({
    url: '/integrations/hospitals/sync-pet-health',
    method: 'POST',
    data: payload,
    ...withHospitalToken(hospitalToken)
  }),
  adminReEncryptPets: (adminKey, limit = 100) => request({
    url: '/integrations/admin/re-encrypt-pets',
    method: 'POST',
    data: { limit },
    ...withAdminKey(adminKey)
  }),
  adminShipOrder: (adminKey, orderId, payload) => request({
    url: `/orders/admin/${orderId}/ship`,
    method: 'POST',
    data: payload,
    ...withAdminKey(adminKey)
  }),
  adminReviewReturn: (adminKey, returnId, payload) => request({
    url: `/returns/${returnId}/admin-review`,
    method: 'POST',
    data: payload,
    ...withAdminKey(adminKey)
  })
};
