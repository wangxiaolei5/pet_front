<template>
  <view class="page">
    <view class="card" v-for="h in list" :key="h.id">
      <view class="name">{{ h.name }}</view>
      <view class="text-muted">{{ h.address }}</view>
      <view class="text-muted">电话：{{ h.phone || '-' }}</view>
      <view class="text-muted">服务：{{ detailMap[h.id]?.services?.join('、') || '-' }}</view>
      <view class="ops">
        <button size="mini" @click="loadDetail(h.id)">刷新详情</button>
        <button size="mini" class="btn-primary" @click="toBook(h.id)">预约服务</button>
      </view>
    </view>
    <view class="card" v-if="showForm">
      <view class="section-title">提交预约</view>
      <picker :range="petOptions" range-key="label" @change="onPetChange">
        <view class="picker">{{ selectedPetLabel || '请选择宠物' }}</view>
      </picker>
      <input v-model="serviceType" placeholder="服务类型（如体检）" class="ipt" />
      <input v-model="appointmentTime" placeholder="预约时间（如 2026-05-01T10:00:00.000Z）" class="ipt" />
      <button class="btn-primary" @click="submit">确认预约</button>
    </view>
  </view>
</template>
<script setup>
import { computed, ref, onMounted } from 'vue';
import { api } from '../../api';
const list = ref([]);
const pets = ref([]);
const detailMap = ref({});
const currentHospitalId = ref('');
const serviceType = ref('体检');
const appointmentTime = ref(new Date(Date.now() + 86400000).toISOString());
const selectedPetId = ref('');
const showForm = ref(false);
const petOptions = computed(() => pets.value.map((p) => ({ ...p, label: `${p.name} (${p.breed || '未知'})` })));
const selectedPetLabel = computed(() => petOptions.value.find((p) => p.id === selectedPetId.value)?.label || '');
const load = async () => {
  list.value = await api.hospitals({ limit: 50 });
  pets.value = await api.pets();
  if (pets.value[0]) selectedPetId.value = pets.value[0].id;
  for (const h of list.value) {
    await loadDetail(h.id);
  }
};
const loadDetail = async (hospitalId) => {
  const detail = await api.hospitalDetail(hospitalId);
  detailMap.value = { ...detailMap.value, [hospitalId]: detail };
};
const toBook = (hospitalId) => {
  currentHospitalId.value = hospitalId;
  showForm.value = true;
};
const onPetChange = (e) => {
  const idx = Number(e.detail.value);
  selectedPetId.value = petOptions.value[idx]?.id || '';
};
const submit = async () => {
  if (!selectedPetId.value || !currentHospitalId.value) {
    uni.showToast({ title: '请先选择宠物和医院', icon: 'none' });
    return;
  }
  await api.createAppointment({
    petId: selectedPetId.value,
    hospitalId: currentHospitalId.value,
    serviceType: serviceType.value,
    appointmentTime: appointmentTime.value
  });
  uni.showToast({ title: '预约成功', icon: 'success' });
  showForm.value = false;
};
onMounted(load);
</script>
<style scoped>
.page { padding: 20rpx; }
.name { font-weight: 700; margin-bottom: 8rpx; }
.picker, .ipt {
  background: #f7f8fa;
  border-radius: 12rpx;
  padding: 14rpx;
  margin-bottom: 12rpx;
}
.ops { margin-top: 10rpx; display: flex; gap: 8rpx; }
</style>
