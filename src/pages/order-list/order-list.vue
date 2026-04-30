<template>
  <view class="page">
    <view class="card" v-for="order in list" :key="order.id">
      <view class="row">
        <text>订单号 {{ order.id }}</text>
        <text class="tag">{{ order.status }}</text>
      </view>
      <view class="text-muted">金额 ¥{{ Number(order.totalPrice).toFixed(2) }}</view>
      <view class="text-muted">创建 {{ format(order.createdAt) }}</view>
      <view class="ops">
        <button size="mini" @click="logistics(order.id)">物流</button>
        <button size="mini" @click="prepay(order.id)">支付参数</button>
        <button size="mini" @click="confirmReceived(order.id)">确认收货</button>
        <button size="mini" @click="cancel(order.id)">取消</button>
      </view>
    </view>
    <view class="card" @click="goReturns">申请退货 / 售后</view>
    <view v-if="!list.length" class="text-muted empty">暂无订单</view>
  </view>
</template>
<script setup>
import { ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { api } from '../../api';
const list = ref([]);
const load = async () => {
  list.value = await api.orderList();
};
const format = (t) => (t ? t.replace('T', ' ').slice(0, 19) : '-');
const logistics = async (id) => {
  const data = await api.orderLogistics(id);
  uni.showModal({
    title: '物流信息',
    content: `状态: ${data.logisticsStatus}\n单号: ${data.shippingNo || '-'}\n公司: ${data.shippingCompany || '-'}`,
    showCancel: false
  });
};
const prepay = async (id) => {
  const data = await api.orderPrepay(id);
  uni.showModal({ title: '预支付参数', content: JSON.stringify(data), showCancel: false });
};
const confirmReceived = async (id) => {
  await api.orderConfirmReceived(id);
  uni.showToast({ title: '已确认收货', icon: 'success' });
  await load();
};
const cancel = async (id) => {
  await api.orderCancel(id);
  uni.showToast({ title: '已取消', icon: 'success' });
  await load();
};
const goReturns = () => uni.navigateTo({ url: '/pages/returns/index' });
onShow(load);
</script>
<style scoped>
.page { padding: 20rpx; }
.row { display: flex; justify-content: space-between; margin-bottom: 10rpx; }
.tag { color: #ff7e8a; font-weight: 700; }
.ops { margin-top: 12rpx; display: flex; flex-wrap: wrap; gap: 10rpx; }
.empty { text-align: center; margin-top: 100rpx; }
</style>
