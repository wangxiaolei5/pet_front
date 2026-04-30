export const STORAGE_KEYS = {
  token: 'PET_TOKEN',
  baseUrl: 'PET_BASE_URL'
};
export const DEFAULT_BASE_URL = 'http://localhost:3000/api/v1';
export const getBaseUrl = () => uni.getStorageSync(STORAGE_KEYS.baseUrl) || DEFAULT_BASE_URL;
export const getToken = () => uni.getStorageSync(STORAGE_KEYS.token) || '';
export const setToken = (token) => uni.setStorageSync(STORAGE_KEYS.token, token || '');
export const clearToken = () => uni.removeStorageSync(STORAGE_KEYS.token);
