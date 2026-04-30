<template>
  <view class="page">
    <view class="card">
      <view class="section-title">申请退货</view>
      <picker :range="orderOptions" range-key="label" @change="onOrderChange">
        <view class="picker">{{ selectedOrderLabel || '请选择订单' }}</view>
      </picker>
      <input v-model="reason" class="ipt" placeholder="退货原因" />
      <button class="btn-primary" @click="applyReturn">提交退货</button>
    </view>
    <view class="card">
      <view class="section-title">退货记录</view>
      <view v-for="item in returns" :key="item.id" class="row">
        <view>
          <view>订单 {{ item.orderId }}</view>
          <view class="text-muted">状态 {{ item.status }} | 原因 {{ item.reason }}</view>
        </view>
        <view class="ops">
          <button size="mini" @click="detail(item.id)">详情</button>
          <button size="mini" @click="cancel(item.id)" :disabled="item.status!=='APPLIED'">取消</button>
        </view>
      </view>
      <view v-if="!returns.length" class="text-muted">暂无退货记录</view>
    </view>
  </view>
</template>
<script setup>
import { computed, ref, onMounted } from 'vue';
import { api } from '../../api';
const orders = ref([]);
const returns = ref([]);
const selectedOrderId = ref('');
const reason = ref('商品不符合预期');
const orderOptions = computed(() => orders.value.map((o) => ({ ...o, label: `${o.id} | ¥${Number(o.totalPrice).toFixed(2)} | ${o.status}` })));
const selectedOrderLabel = computed(() => orderOptions.value.find((o) => o.id === selectedOrderId.value)?.label || '');
const load = async () => {
  orders.value = await api.orderList();
  returns.value = await api.returnList();
  if (!selectedOrderId.value && orders.value[0]) selectedOrderId.value = orders.value[0].id;
};
const onOrderChange = (e) => {
  const idx = Number(e.detail.value);
  selectedOrderId.value = orderOptions.value[idx]?.id || '';
};
const applyReturn = async () => {
  if (!selectedOrderId.value) {
    uni.showToast({ title: '请选择订单', icon: 'none' });
    return;
  }
  await api.returnApply({ orderId: selectedOrderId.value, reason: reason.value });
  uni.showToast({ title: '退货申请已提交', icon: 'success' });
  await load();
};
const detail = async (id) => {
  const data = await api.returnDetail(id);
  uni.showModal({ title: '退货详情', content: JSON.stringify(data, null, 2), showCancel: false });
};
const cancel = async (id) => {
  await api.returnCancel(id);
  uni.showToast({ title: '已取消', icon: 'success' });
  await load();
};
onMounted(load);
</script>
<style scoped>
.page { padding: 20rpx; }
.picker, .ipt {
  background: #f7f8fa;
  border-radius: 12rpx;
  padding: 14rpx;
  margin-bottom: 12rpx;
}
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12rpx 0;
  border-bottom: 1rpx solid #f1f2f6;
}
.row:last-child { border-bottom: none; }
.ops { display: flex; gap: 8rpx; }
</style>
