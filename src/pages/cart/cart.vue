<template>
  <view class="page">
    <view class="list-wrap" v-if="list.length">
      <view class="card cart-card" v-for="item in list" :key="item.id">
        <view class="name">{{ item.product?.name || item.productId }}</view>
        <view class="row">
          <view class="text-muted">单价 ¥{{ Number(item.product?.price || 0).toFixed(2) }}</view>
          <view class="qty-tag">数量 {{ item.quantity }}</view>
        </view>
        <view class="ops">
          <button size="mini" class="op-btn" @click="changeQty(item, Math.max(1, item.quantity - 1))">-1</button>
          <button size="mini" class="op-btn" @click="changeQty(item, item.quantity + 1)">+1</button>
          <button size="mini" class="op-btn danger" @click="remove(item.id)">删除</button>
        </view>
      </view>
    </view>
    <view v-else class="card empty text-muted">购物车还空着，去挑点好物吧</view>
    <view class="card total">
      <view>总计</view>
      <view class="price">¥{{ total.toFixed(2) }}</view>
    </view>
    <button class="btn-primary checkout-btn" @click="goCheckout">去结算</button>
  </view>
</template>
<script setup>
import { ref, computed } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { api } from '../../api';
const list = ref([]);
const load = async () => {
  list.value = await api.cartList();
};
const changeQty = async (item, quantity) => {
  await api.cartUpdate(item.id, { quantity });
  await load();
};
const remove = async (id) => {
  await api.cartDelete(id);
  await load();
};
const total = computed(() => list.value.reduce((sum, item) => {
  const price = Number(item.product?.price || 0);
  return sum + price * item.quantity;
}, 0));
const goCheckout = () => {
  if (!list.value.length) {
    uni.showToast({ title: '购物车为空', icon: 'none' });
    return;
  }
  uni.navigateTo({ url: '/pages/checkout/checkout' });
};
onShow(load);
</script>
<style scoped>
.page { padding: 20rpx; background: #fff7f8; min-height: 100vh; }
.list-wrap {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}
.cart-card {
  border: 1rpx solid #ffe6e1;
}
.name { font-weight: 700; color: #2f3542; font-size: 30rpx; }
.row { display: flex; justify-content: space-between; margin: 12rpx 0; align-items: center; }
.qty-tag {
  font-size: 22rpx;
  color: #7f8792;
  background: #fff1ec;
  border-radius: 999rpx;
  padding: 4rpx 10rpx;
}
.ops { display: flex; gap: 10rpx; }
.op-btn {
  border-radius: 999rpx;
  background: #ffe5db;
  color: #7a4f41;
}
.op-btn.danger {
  background: #ffe0df;
  color: #d65f5f;
}
.total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 16rpx 0;
  border: 1rpx solid #ffe6e1;
}
.price { color: #ff764c; font-size: 34rpx; font-weight: 700; }
.checkout-btn {
  background: linear-gradient(120deg, #ffb28e, #ff8f72);
}
.empty { text-align: center; border: 1rpx solid #ffe6e1; }
</style>
