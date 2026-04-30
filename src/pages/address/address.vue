<template>
  <view class="page">
    <view class="card" v-for="a in list" :key="a.id">
      <view>{{ a.contactName }} {{ a.contactPhone }}</view>
      <view class="text-muted">{{ a.region }} {{ a.detailAddress }}</view>
      <view class="text-muted">{{ a.isDefault ? '默认地址' : '' }}</view>
      <view class="ops">
        <button size="mini" @click="prefill(a)">编辑</button>
        <button size="mini" type="warn" @click="remove(a.id)">删除</button>
      </view>
    </view>
    <view class="card">
      <view class="section-title">{{ editId ? '编辑地址' : '新增地址' }}</view>
      <input v-model="form.contactName" placeholder="收件人" class="ipt" />
      <input v-model="form.contactPhone" placeholder="手机号" class="ipt" />
      <input v-model="form.region" placeholder="省市区" class="ipt" />
      <input v-model="form.detailAddress" placeholder="详细地址" class="ipt" />
      <input v-model="form.postalCode" placeholder="邮编（选填）" class="ipt" />
      <label class="chk"><checkbox :checked="form.isDefault" @click="form.isDefault=!form.isDefault" /> 设为默认地址</label>
      <button class="btn-primary" @click="submit">{{ editId ? '保存修改' : '保存地址' }}</button>
      <button size="mini" @click="importWechatDemo">导入微信地址（示例）</button>
    </view>
  </view>
</template>
<script setup>
import { reactive, ref } from 'vue';
import { onShow } from '@dcloudio/uni-app';
import { api } from '../../api';
const list = ref([]);
const editId = ref('');
const form = reactive({ contactName: '', contactPhone: '', region: '', detailAddress: '', postalCode: '', isDefault: false });
const load = async () => {
  list.value = await api.addresses();
};
const resetForm = () => {
  editId.value = '';
  Object.assign(form, { contactName: '', contactPhone: '', region: '', detailAddress: '', postalCode: '', isDefault: false });
};
const prefill = (a) => {
  editId.value = a.id;
  Object.assign(form, {
    contactName: a.contactName || '',
    contactPhone: a.contactPhone || '',
    region: a.region || '',
    detailAddress: a.detailAddress || '',
    postalCode: a.postalCode || '',
    isDefault: !!a.isDefault
  });
};
const submit = async () => {
  if (!form.contactName || !form.contactPhone || !form.region || !form.detailAddress) {
    uni.showToast({ title: '请完整填写地址信息', icon: 'none' });
    return;
  }
  const payload = { ...form, postalCode: form.postalCode || undefined };
  if (editId.value) {
    await api.updateAddress(editId.value, payload);
    uni.showToast({ title: '修改成功', icon: 'success' });
  } else {
    await api.createAddress(payload);
    uni.showToast({ title: '保存成功', icon: 'success' });
  }
  resetForm();
  await load();
};
const remove = async (id) => {
  await api.deleteAddress(id);
  uni.showToast({ title: '已删除', icon: 'success' });
  await load();
};
const importWechatDemo = async () => {
  await api.importWechatAddress({
    userName: '微信用户',
    telNumber: '13800000000',
    provinceName: '广东省',
    cityName: '深圳市',
    countyName: '南山区',
    detailInfo: '科技园1号'
  });
  uni.showToast({ title: '导入成功', icon: 'success' });
  await load();
};
onShow(load);
</script>
<style scoped>
.page { padding: 20rpx; }
.ipt {
  background: #f7f8fa;
  border-radius: 12rpx;
  margin-bottom: 12rpx;
  padding: 14rpx;
}
.chk { display: block; margin: 8rpx 0 14rpx; color: #8a8f99; }
.ops { margin-top: 10rpx; display: flex; gap: 8rpx; }
</style>
