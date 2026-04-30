<template>
  <view class="page">
    <view class="card">
      <view class="section-title">新建提醒</view>
      <picker :range="petOptions" range-key="label" @change="onPetChange">
        <view class="picker">{{ selectedPetLabel || '请选择宠物' }}</view>
      </picker>
      <input v-model="form.type" class="ipt" placeholder="提醒类型（如 VACCINE）" />
      <input v-model="form.remindAt" class="ipt" placeholder="提醒时间 ISO，如 2026-05-01T09:00:00.000Z" />
      <button class="btn-primary" @click="create">创建提醒</button>
    </view>
    <view class="card">
      <view class="section-title">提醒列表</view>
      <view v-for="item in reminders" :key="item.id" class="row">
        <view>
          <view>{{ item.type }}</view>
          <view class="text-muted">{{ item.pet?.name }} | {{ format(item.remindAt) }}</view>
          <view class="text-muted">状态 {{ item.status }}</view>
        </view>
        <button size="mini" @click="done(item.id)" :disabled="item.status==='DONE'">完成</button>
      </view>
      <view v-if="!reminders.length" class="text-muted">暂无提醒</view>
    </view>
  </view>
</template>
<script setup>
import { computed, reactive, ref, onMounted } from 'vue';
import { api } from '../../api';
const reminders = ref([]);
const pets = ref([]);
const selectedPetId = ref('');
const form = reactive({ type: 'VACCINE', remindAt: new Date(Date.now() + 86400000).toISOString() });
const petOptions = computed(() => pets.value.map((p) => ({ ...p, label: `${p.name} (${p.breed || '未知'})` })));
const selectedPetLabel = computed(() => petOptions.value.find((p) => p.id === selectedPetId.value)?.label || '');
const format = (t) => (t ? t.replace('T', ' ').slice(0, 19) : '-');
const load = async () => {
  reminders.value = await api.healthReminders();
  pets.value = await api.pets();
  if (!selectedPetId.value && pets.value[0]) selectedPetId.value = pets.value[0].id;
};
const onPetChange = (e) => {
  const idx = Number(e.detail.value);
  selectedPetId.value = petOptions.value[idx]?.id || '';
};
const create = async () => {
  if (!selectedPetId.value) {
    uni.showToast({ title: '请先创建宠物档案', icon: 'none' });
    return;
  }
  await api.createReminder({ petId: selectedPetId.value, type: form.type, remindAt: form.remindAt });
  uni.showToast({ title: '创建成功', icon: 'success' });
  await load();
};
const done = async (id) => {
  await api.doneReminder(id);
  uni.showToast({ title: '已完成', icon: 'success' });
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
</style>
