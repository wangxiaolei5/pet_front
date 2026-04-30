import request from '../../utils/http';

export const petApi = {
  pets: () => request({ url: '/pets', auth: true }),
  createPet: (payload) => request({ url: '/pets', method: 'POST', auth: true, data: payload }),
  updatePet: (id, payload) => request({ url: `/pets/${id}`, method: 'PATCH', auth: true, data: payload }),
  deletePet: (id, reason) =>
    request({
      url: `/pets/${id}`,
      method: 'DELETE',
      auth: true,
      data: reason ? { reason } : undefined
    }),
  petAudits: (id) => request({ url: `/pets/${id}/audits`, auth: true })
};
