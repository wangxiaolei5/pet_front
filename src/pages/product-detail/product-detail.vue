<template>
  <view class="page" v-if="detail">
    <view class="card">
      <view class="cover">{{ (detail.name || '宠').slice(0, 1) }}</view>
      <view class="name">{{ detail.name }}</view>
      <view class="text-muted">{{ detail.description || '暂无描述' }}</view>
      <view class="row">
        <text class="price">¥{{ Number(detail.price).toFixed(2) }}</text>
        <text class="stock">库存 {{ detail.stock }}</text>
      </view>
      <button class="btn-primary buy-btn" @click="addCart">加入购物车</button>
    </view>
  </view>
</template>
<script setup>
import { ref, onMounted } from 'vue';
import { api } from '../../api';
const detail = ref(null);
const productId = ref('');
onMounted(async () => {
  const pages = getCurrentPages();
  const current = pages[pages.length - 1];
  productId.value = current?.options?.id || '';
  if (!productId.value) return;
  detail.value = await api.productDetail(productId.value);
});
const addCart = async () => {
  await api.cartAdd(productId.value, 1);
  uni.showToast({ title: '已加入购物车', icon: 'success' });
};
</script>
<style scoped>
.page { padding: 20rpx; background: #fff7f8; min-height: 100vh; }
.card { border: 1rpx solid #ffe6e1; }
.cover {
  width: 140rpx;
  height: 140rpx;
  border-radius: 20rpx;
  background: linear-gradient(135deg, #ffb89f, #ff916f);
  color: #fff;
  font-size: 56rpx;
  font-weight: 700;
  text-align: center;
  line-height: 140rpx;
  margin-bottom: 14rpx;
}
.name { font-size: 36rpx; font-weight: 700; margin-bottom: 12rpx; }
.row { display: flex; justify-content: space-between; margin: 18rpx 0; }
.price { color: #ff764c; font-size: 34rpx; font-weight: 700; }
.stock {
  font-size: 22rpx;
  color: #7f8792;
  background: #fff1ec;
  border-radius: 999rpx;
  padding: 4rpx 10rpx;
}
.buy-btn {
  background: linear-gradient(120deg, #ffb28e, #ff8f72);
}
</style>
