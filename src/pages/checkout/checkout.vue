<template>
  <view class="page">
    <view class="card">
      <view class="section-title">选择地址</view>
      <picker :range="addressOptions" range-key="label" @change="onAddressChange">
        <view class="picker">
          {{ selectedAddress ? selectedAddress.label : '请选择地址（先去地址页新增）' }}
        </view>
      </picker>
      <button size="mini" class="address-btn" @click="goAddress">管理地址</button>
    </view>
    <view class="card goods-card">
      <view class="section-title">结算商品</view>
      <view v-for="item in cartList" :key="item.id" class="row">
        <text>{{ item.product?.name }}</text>
        <text class="qty-tag">x{{ item.quantity }}</text>
      </view>
      <view class="total">
        <text>应付</text>
        <text class="price">¥{{ total.toFixed(2) }}</text>
      </view>
    </view>
    <button class="btn-primary submit-btn" :disabled="submitting" @click="submit">
      {{ submitting ? '提交中...' : '提交订单' }}
    </button>
  </view>
</template>
<script setup>
import { ref, computed, onMounted } from 'vue';
import { api } from '../../api';
const addresses = ref([]);
const cartList = ref([]);
const selectedAddressId = ref('');
const submitting = ref(false);
const addressOptions = computed(() => addresses.value.map((a) => ({
  ...a,
  label: `${a.contactName} ${a.contactPhone} ${a.region} ${a.detailAddress}`
})));
const selectedAddress = computed(() => addressOptions.value.find((a) => a.id === selectedAddressId.value));
const total = computed(() => cartList.value.reduce((sum, item) => sum + Number(item.product?.price || 0) * item.quantity, 0));
const onAddressChange = (e) => {
  const idx = Number(e.detail.value);
  selectedAddressId.value = addressOptions.value[idx]?.id || '';
};
const load = async () => {
  addresses.value = await api.addresses();
  cartList.value = await api.cartList();
  const def = addresses.value.find((a) => a.isDefault) || addresses.value[0];
  selectedAddressId.value = def?.id || '';
};
const submit = async () => {
  if (submitting.value) return;
  if (!selectedAddressId.value) {
    uni.showToast({ title: '请选择地址', icon: 'none' });
    return;
  }
  if (!cartList.value.length) {
    uni.showToast({ title: '购物车为空', icon: 'none' });
    return;
  }
  submitting.value = true;
  const payload = {
    addressId: selectedAddressId.value,
    items: cartList.value.map((item) => ({ productId: item.productId, quantity: item.quantity }))
  };
  try {
    await api.createOrder(payload);
    uni.showToast({ title: '下单成功', icon: 'success' });
    const ids = cartList.value.map((item) => item.id);
    for (const id of ids) {
      await api.cartDelete(id);
    }
    setTimeout(() => {
      uni.redirectTo({ url: '/pages/order-list/order-list' });
    }, 500);
  } finally {
    submitting.value = false;
  }
};
const goAddress = () => uni.navigateTo({ url: '/pages/address/address' });
onMounted(load);
</script>
<style scoped>
.page { padding: 20rpx; background: #fff7f8; min-height: 100vh; }
.card {
  border: 1rpx solid #ffe6e1;
  margin-bottom: 12rpx;
}
.picker {
  background: #fff2ee;
  border-radius: 12rpx;
  padding: 16rpx;
  margin-bottom: 14rpx;
}
.address-btn {
  border-radius: 999rpx;
  background: #ffe4d9;
  color: #7a4f41;
}
.row {
  display: flex;
  justify-content: space-between;
  padding: 12rpx 0;
  border-bottom: 1rpx solid #f1f2f6;
}
.qty-tag {
  font-size: 22rpx;
  color: #7f8792;
  background: #fff1ec;
  border-radius: 999rpx;
  padding: 4rpx 10rpx;
}
.total {
  margin-top: 16rpx;
  display: flex;
  justify-content: space-between;
  font-weight: 600;
}
.price { color: #ff764c; }
.submit-btn {
  background: linear-gradient(120deg, #ffb28e, #ff8f72);
}
.submit-btn[disabled] {
  opacity: 0.65;
}
</style>
