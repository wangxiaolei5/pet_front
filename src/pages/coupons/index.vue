<template>
  <view class="page">
    <view class="card">
      <view class="section-title">可领取优惠券</view>
      <view v-for="item in available" :key="item.id" class="row">
        <view>
          <view>{{ item.name }}</view>
          <view class="text-muted">满 {{ Number(item.minOrderAmount).toFixed(2) }} 减 {{ Number(item.discountAmount).toFixed(2) }}</view>
        </view>
        <button size="mini" @click="receive(item.id)">领取</button>
      </view>
    </view>
    <view class="card">
      <view class="section-title">我的优惠券</view>
      <view v-for="item in mine" :key="item.id" class="row">
        <view>
          <view>{{ item.coupon?.name }}</view>
          <view class="text-muted">状态 {{ item.status }}</view>
        </view>
      </view>
      <view v-if="!mine.length" class="text-muted">暂无优惠券</view>
    </view>
  </view>
</template>
<script setup>
import { ref, onMounted } from 'vue';
import { api } from '../../api';
const available = ref([]);
const mine = ref([]);
const load = async () => {
  available.value = await api.couponAvailable();
  mine.value = await api.couponMine();
};
const receive = async (id) => {
  await api.couponReceive(id);
  uni.showToast({ title: '领取成功', icon: 'success' });
  await load();
};
onMounted(load);
</script>
<style scoped>
.page { padding: 20rpx; }
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12rpx 0;
  border-bottom: 1rpx solid #f1f2f6;
}
.row:last-child { border-bottom: none; }
</style>
