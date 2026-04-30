<template>
  <view class="page">
    <view class="list-wrap" v-if="list.length">
      <view class="card appointment-card" v-for="a in list" :key="a.id">
        <view class="title">{{ a.hospital?.name }} - {{ a.serviceType }}</view>
        <view class="text-muted">宠物 {{ a.pet?.name }} · 时间 {{ format(a.appointmentTime) }}</view>
        <view class="status-row">
          <text class="text-muted">状态</text>
          <text class="status">{{ statusText(a.status) }}</text>
        </view>
      </view>
    </view>
    <view v-else class="card text-muted empty">暂无预约记录，去医院服务页预约吧</view>
  </view>
</template>
<script setup>
import { ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { api } from '../../api';
const list = ref([]);
const format = (t) => (t ? t.replace('T', ' ').slice(0, 19) : '-');
const statusText = (status) => {
  const map = {
    PENDING: '待确认',
    CONFIRMED: '已确认',
    CANCELLED: '已取消',
    DONE: '已完成'
  };
  return map[status] || status;
};
onShow(async () => {
  list.value = await api.appointmentList();
});
</script>
<style scoped>
.page { padding: 20rpx; background: #fff7f8; min-height: 100vh; }
.list-wrap {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}
.appointment-card { border: 1rpx solid #ffe6e1; }
.title {
  font-size: 30rpx;
  font-weight: 700;
  color: #2f3542;
  margin-bottom: 8rpx;
}
.status-row {
  margin-top: 10rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.status {
  font-size: 22rpx;
  color: #ff855d;
  background: #fff1ec;
  border-radius: 999rpx;
  padding: 4rpx 10rpx;
  font-weight: 700;
}
.empty { text-align: center; margin-top: 40rpx; border: 1rpx solid #ffe6e1; }
</style>
