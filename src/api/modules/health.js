import request from '../../utils/http';

export const healthApi = {
  healthReminders: (status) =>
    request({
      url: '/health/reminders',
      auth: true,
      data: status ? { status } : undefined
    }),
  createReminder: (payload) =>
    request({
      url: '/health/reminders',
      method: 'POST',
      auth: true,
      data: payload
    }),
  doneReminder: (id) =>
    request({
      url: `/health/reminders/${id}/done`,
      method: 'POST',
      auth: true
    })
};
