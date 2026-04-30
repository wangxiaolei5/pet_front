import { getBaseUrl, getToken } from './auth';
const request = (options) => {
  const { url, method = 'GET', data, auth = false, headers = {} } = options;
  return new Promise((resolve, reject) => {
    const token = getToken();
    const requestHeaders = {
      'Content-Type': 'application/json',
      ...headers
    };
    if (auth && token) {
      requestHeaders.Authorization = `Bearer ${token}`;
    }
    uni.request({
      url: `${getBaseUrl()}${url}`,
      method,
      data,
      header: requestHeaders,
      success: (res) => {
        const payload = res.data || {};
        if (res.statusCode >= 400) {
          const message = payload.message || `HTTP_${res.statusCode}`;
          uni.showToast({ title: message, icon: 'none' });
          reject(new Error(message));
          return;
        }
        if (payload.code !== 0) {
          const message = payload.message || '请求失败';
          uni.showToast({ title: message, icon: 'none' });
          reject(new Error(message));
          return;
        }
        resolve(payload.data);
      },
      fail: (err) => {
        uni.showToast({ title: '网络异常，请检查后端服务', icon: 'none' });
        reject(err);
      }
    });
  });
};
export default request;
