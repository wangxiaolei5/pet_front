<template>
  <view class="page">
    <view class="card profile">
      <view class="profile-row">
        <view>
          <view class="profile-title">我的宠物空间</view>
          <view class="text-muted">当前状态：{{ token ? '已登录' : '未登录' }}</view>
        </view>
        <view class="status-tag">{{ consent?.authorized ? '已授权' : '未授权' }}</view>
      </view>
      <view class="text-muted">服务地址：{{ baseUrl }}</view>
      <view class="text-muted">用户：{{ profile?.id || '-' }} {{ profile?.phone || '-' }}</view>
      <view class="action-row">
        <button size="mini" class="warm-btn" @click="go('/pages/dev-login/index')">去登录</button>
        <button size="mini" class="plain-btn" @click="reload">刷新</button>
        <button size="mini" class="plain-btn" @click="healthConsent">健康授权</button>
      </view>
    </view>
    <view class="card bind-card">
      <view class="section-title">手机号绑定</view>
      <input v-model="phone" class="ipt" placeholder="绑定手机号" />
      <button class="btn-primary bind-btn" @click="bindPhone">保存绑定</button>
    </view>
    <view class="card feature">
      <view class="section-title">常用入口</view>
      <view class="menu-grid">
        <view class="menu" @click="go('/pages/pet-profile/pet-profile')">宠物档案</view>
        <view class="menu" @click="go('/pages/hospital-list/hospital-list')">医院预约</view>
        <view class="menu" @click="go('/pages/cart/cart')">购物车</view>
        <view class="menu" @click="go('/pages/order-list/order-list')">我的订单</view>
        <view class="menu" @click="go('/pages/appointment/appointment')">我的预约</view>
        <view class="menu" @click="go('/pages/address/address')">收货地址</view>
        <view class="menu" @click="go('/pages/coupons/index')">优惠券</view>
        <view class="menu" @click="go('/pages/reminders/index')">健康提醒</view>
      </view>
    </view>
    <button v-if="token" class="logout-btn" type="warn" @click="logout">退出登录</button>
    <button v-else class="btn-primary login-btn" @click="go('/pages/dev-login/index')">去登录</button>
  </view>
</template>
<script setup>
import { ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { api } from '../../api';
import { STORAGE_KEYS, clearToken } from '../../utils/auth';
const token = ref('');
const baseUrl = ref('');
const profile = ref(null);
const consent = ref(null);
const phone = ref('');
const TAB_PAGES = new Set([
  '/pages/index/index',
  '/pages/product-list/product-list',
  '/pages/hospital-list/hospital-list',
  '/pages/user/user'
]);
const reload = async () => {
  token.value = uni.getStorageSync(STORAGE_KEYS.token) || '';
  baseUrl.value = uni.getStorageSync(STORAGE_KEYS.baseUrl) || 'http://localhost:3000/api/v1';
  if (!token.value) {
    profile.value = null;
    consent.value = null;
    return;
  }
  profile.value = await api.me();
  consent.value = await api.getHealthConsent();
  phone.value = profile.value?.phone || '';
};
const go = (url) => {
  if (TAB_PAGES.has(url)) {
    uni.switchTab({ url });
    return;
  }
  uni.navigateTo({ url });
};
const logout = () => {
  clearToken();
  reload();
  uni.showToast({ title: '已退出', icon: 'success' });
};
const healthConsent = async () => {
  await api.setHealthConsent(true);
  uni.showToast({ title: '已授权', icon: 'success' });
  await reload();
};
const bindPhone = async () => {
  if (!phone.value) {
    uni.showToast({ title: '请输入手机号', icon: 'none' });
    return;
  }
  await api.bindPhone(phone.value);
  uni.showToast({ title: '绑定成功', icon: 'success' });
  await reload();
};
onShow(reload);
</script>
<style scoped>
.page { padding: 20rpx; background: #fff7f8; min-height: 100vh; }
.profile {
  margin-bottom: 14rpx;
  border: 1rpx solid #ffe1dc;
  background: linear-gradient(135deg, #ffd4d8, #ffc88f);
}
.profile-row {
  display: flex;
  justify-content: space-between;
  gap: 12rpx;
  margin-bottom: 10rpx;
}
.profile-title { font-size: 34rpx; font-weight: 700; color: #3c2f2f; }
.status-tag {
  align-self: flex-start;
  border-radius: 999rpx;
  background: rgba(255, 255, 255, 0.45);
  color: #684f46;
  font-size: 22rpx;
  padding: 6rpx 12rpx;
}
.action-row {
  margin-top: 12rpx;
  display: flex;
  gap: 10rpx;
  flex-wrap: wrap;
}
.warm-btn {
  margin: 0;
  border-radius: 999rpx;
  color: #fff;
  background: linear-gradient(120deg, #ffb28e, #ff8f72);
}
.plain-btn {
  margin: 0;
  border-radius: 999rpx;
  color: #7a4f41;
  background: #ffe9df;
}
.bind-card {
  border: 1rpx solid #ffe6e1;
  margin-bottom: 14rpx;
}
.ipt {
  margin-top: 10rpx;
  background: #fff3ef;
  border-radius: 12rpx;
  padding: 14rpx;
}
.bind-btn { margin-top: 12rpx; }
.feature {
  border: 1rpx solid #ffe6e1;
}
.menu-grid {
  margin-top: 10rpx;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10rpx;
}
.menu {
  background: #fff2ee;
  border: 1rpx solid #ffe0d7;
  border-radius: 14rpx;
  padding: 18rpx 14rpx;
  font-weight: 600;
  color: #3f4650;
}
.logout-btn {
  margin-top: 14rpx;
  border-radius: 999rpx;
  font-size: 24rpx;
}
.login-btn {
  margin-top: 14rpx;
}
</style>
