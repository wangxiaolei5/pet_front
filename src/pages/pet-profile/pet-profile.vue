<template>
  <view class="page">
    <view class="card" v-for="pet in list" :key="pet.id">
      <view class="name">{{ pet.name }}（{{ pet.breed || '未知品种' }}）</view>
      <view class="text-muted">年龄: {{ pet.ageMonths || '-' }} 月</view>
      <view class="text-muted">体重: {{ pet.weightKg || '-' }} kg</view>
      <view class="text-muted">病史: {{ pet.medicalHistory || '暂无' }}</view>
      <view class="ops">
        <button size="mini" @click="prefill(pet)">编辑</button>
        <button size="mini" @click="showAudits(pet.id)">审计</button>
        <button size="mini" type="warn" @click="remove(pet.id)">删除</button>
      </view>
    </view>
    <view class="card">
      <view class="section-title">{{ editId ? '编辑宠物档案' : '新增宠物档案' }}</view>
      <input v-model="form.name" placeholder="宠物名称" class="ipt" />
      <input v-model="form.breed" placeholder="品种（如 英短猫）" class="ipt" />
      <input v-model="form.ageMonths" type="number" placeholder="年龄（月）" class="ipt" />
      <input v-model="form.weightKg" type="digit" placeholder="体重（kg）" class="ipt" />
      <input v-model="form.gender" placeholder="性别（公/母）" class="ipt" />
      <textarea v-model="form.medicalHistory" placeholder="病史" class="ipt textarea" />
      <button class="btn-primary" @click="submit">{{ editId ? '保存修改' : '保存档案' }}</button>
    </view>
  </view>
</template>
<script setup>
import { reactive, ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { api } from '../../api';
const list = ref([]);
const editId = ref('');
const form = reactive({ name: '', breed: '', ageMonths: '', weightKg: '', gender: '', medicalHistory: '' });
const resetForm = () => {
  editId.value = '';
  Object.assign(form, { name: '', breed: '', ageMonths: '', weightKg: '', gender: '', medicalHistory: '' });
};
const load = async () => {
  list.value = await api.pets();
};
const prefill = (pet) => {
  editId.value = pet.id;
  Object.assign(form, {
    name: pet.name || '',
    breed: pet.breed || '',
    ageMonths: pet.ageMonths || '',
    weightKg: pet.weightKg || '',
    gender: pet.gender || '',
    medicalHistory: pet.medicalHistory || ''
  });
};
const payload = () => ({
  name: form.name,
  breed: form.breed || undefined,
  ageMonths: form.ageMonths ? Number(form.ageMonths) : undefined,
  weightKg: form.weightKg ? Number(form.weightKg) : undefined,
  gender: form.gender || undefined,
  medicalHistory: form.medicalHistory || undefined
});
const submit = async () => {
  if (!form.name) {
    uni.showToast({ title: '请填写宠物名称', icon: 'none' });
    return;
  }
  if (editId.value) {
    await api.updatePet(editId.value, payload());
    uni.showToast({ title: '修改成功', icon: 'success' });
  } else {
    await api.createPet(payload());
    uni.showToast({ title: '保存成功', icon: 'success' });
  }
  resetForm();
  await load();
};
const remove = async (id) => {
  await api.deletePet(id, '用户主动删除');
  uni.showToast({ title: '已删除', icon: 'success' });
  await load();
};
const showAudits = async (id) => {
  const audits = await api.petAudits(id);
  const text = (audits || []).slice(0, 5).map((a) => `${a.action} ${a.changedBy || '-'} ${a.createdAt || ''}`).join('\n');
  uni.showModal({ title: '最近审计日志', content: text || '暂无', showCancel: false });
};
onShow(load);
</script>
<style scoped>
.page { padding: 20rpx; }
.name { font-weight: 700; margin-bottom: 8rpx; }
.ops { margin-top: 10rpx; display: flex; gap: 8rpx; }
.ipt {
  background: #f7f8fa;
  border-radius: 12rpx;
  margin-bottom: 12rpx;
  padding: 14rpx;
}
.textarea { min-height: 120rpx; width: 100%; }
</style>
