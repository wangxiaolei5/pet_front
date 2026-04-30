<template>
  <view class="page">
    <view class="card form-card">
      <view class="section-title">开发环境登录</view>
      <view class="hint">用于联调后端 `ALLOW_DEV_TOKEN=true` 场景</view>
      <view class="field">
        <text>后端地址</text>
        <input v-model="baseUrl" placeholder="http://localhost:3000/api/v1" />
      </view>
      <view class="field">
        <text>用户ID</text>
        <input v-model="userId" placeholder="如 u1001" />
      </view>
      <view class="field">
        <text>OpenID</text>
        <input v-model="openId" placeholder="如 openid_u1001" />
      </view>
      <view class="field">
        <text>手机号</text>
        <input v-model="phone" placeholder="如 13800000000" />
      </view>
      <button class="btn-primary submit-btn" :disabled="saving" @click="saveDevToken">
        {{ saving ? '保存中...' : '保存并进入首页' }}
      </button>
    </view>
  </view>
</template>
<script setup>
import { ref } from 'vue';
import { STORAGE_KEYS, DEFAULT_BASE_URL, setToken } from '../../utils/auth';
const baseUrl = ref(uni.getStorageSync(STORAGE_KEYS.baseUrl) || DEFAULT_BASE_URL);
const userId = ref('u1001');
const openId = ref('openid_u1001');
const phone = ref('13800000000');
const saving = ref(false);
const saveDevToken = async () => {
  if (saving.value) return;
  if (!userId.value) {
    uni.showToast({ title: '请填写用户ID', icon: 'none' });
    return;
  }
  saving.value = true;
  const token = `dev:${userId.value}:${openId.value || ''}:${phone.value || ''}`;
  setToken(token);
  uni.setStorageSync(STORAGE_KEYS.baseUrl, baseUrl.value || DEFAULT_BASE_URL);
  uni.showToast({ title: '已保存', icon: 'success' });
  setTimeout(() => {
    uni.switchTab({ url: '/pages/index/index' });
  }, 500);
  setTimeout(() => {
    saving.value = false;
  }, 600);
};
</script>
<style scoped>
.page {
  padding: 24rpx;
  background: #fff7f8;
  min-height: 100vh;
}
.form-card {
  border: 1rpx solid #ffe6e1;
}
.hint {
  font-size: 24rpx;
  color: #8a8f99;
  margin-bottom: 16rpx;
}
.field {
  margin-bottom: 18rpx;
}
.field text {
  display: block;
  font-size: 24rpx;
  margin-bottom: 8rpx;
}
.field input {
  background: #fff3ef;
  border-radius: 14rpx;
  padding: 18rpx;
  font-size: 26rpx;
}
.submit-btn {
  margin-top: 20rpx;
  background: linear-gradient(120deg, #ffb28e, #ff8f72);
}
.submit-btn[disabled] {
  opacity: 0.65;
}
</style>
