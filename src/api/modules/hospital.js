import request from '../../utils/http';

export const hospitalApi = {
  hospitals: (params = {}) => request({ url: '/hospitals', data: params }),
  hospitalDetail: (id) => request({ url: `/hospitals/${id}` }),
  createAppointment: (payload) =>
    request({
      url: '/hospitals/appointments',
      method: 'POST',
      auth: true,
      data: payload
    }),
  appointmentList: () => request({ url: '/hospitals/appointments', auth: true })
};
