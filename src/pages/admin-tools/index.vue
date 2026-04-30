<template>
  <view class="page">
    <view class="card">
      <view class="section-title">管理员工具</view>
      <input v-model="adminKey" class="ipt" placeholder="x-admin-key" />
      <input v-model="account.hospitalId" class="ipt" placeholder="医院ID" />
      <input v-model="account.username" class="ipt" placeholder="医院账号用户名" />
      <input v-model="account.password" class="ipt" placeholder="医院账号密码" />
      <button class="btn-primary" @click="createHospitalAccount">创建医院账号</button>
      <input v-model="reEncryptLimit" class="ipt" type="number" placeholder="重加密数量 limit" />
      <button size="mini" @click="reEncrypt">触发健康密文轮换</button>
    </view>
    <view class="card">
      <view class="section-title">医院端登录与查询</view>
      <input v-model="hospitalLoginForm.username" class="ipt" placeholder="医院账号用户名" />
      <input v-model="hospitalLoginForm.password" class="ipt" placeholder="医院账号密码" />
      <button class="btn-primary" @click="hospitalLogin">医院登录</button>
      <view class="text-muted">hospitalToken: {{ hospitalToken ? '已获取' : '未获取' }}</view>
      <button size="mini" @click="loadPortalAppointments">查询医院预约列表</button>
      <input v-model="portalPetId" class="ipt" placeholder="查询医院端宠物详情 petId" />
      <button size="mini" @click="loadPortalPet">查询医院端宠物</button>
    </view>
    <view class="card">
      <view class="section-title">医院同步宠物健康</view>
      <input v-model="syncForm.petId" class="ipt" placeholder="petId" />
      <input v-model="syncForm.medicalHistory" class="ipt" placeholder="medicalHistory" />
      <input v-model="syncForm.vaccineRecord" class="ipt" placeholder="vaccineRecord" />
      <input v-model="syncForm.dewormingRecord" class="ipt" placeholder="dewormingRecord" />
      <input v-model="syncForm.checkReport" class="ipt" placeholder="checkReport" />
      <button class="btn-primary" @click="syncPetHealth">提交同步</button>
    </view>
    <view class="card">
      <view class="section-title">接口返回结果</view>
      <scroll-view scroll-y class="result-box">
        <text>{{ resultText }}</text>
      </scroll-view>
    </view>
  </view>
</template>
<script setup>
import { reactive, ref } from 'vue';
import { api } from '../../api';
const adminKey = ref('');
const reEncryptLimit = ref(100);
const hospitalToken = ref('');
const portalPetId = ref('');
const resultText = ref('');
const account = reactive({ hospitalId: '', username: '', password: '' });
const hospitalLoginForm = reactive({ username: '', password: '' });
const syncForm = reactive({
  petId: '',
  medicalHistory: '',
  vaccineRecord: '',
  dewormingRecord: '',
  checkReport: ''
});
const show = (title, data) => {
  resultText.value = `${title}\n${JSON.stringify(data, null, 2)}`;
};
const createHospitalAccount = async () => {
  const data = await api.createHospitalAccount(adminKey.value, account);
  show('创建医院账号成功', data);
};
const reEncrypt = async () => {
  const data = await api.adminReEncryptPets(adminKey.value, Number(reEncryptLimit.value || 100));
  show('触发重加密成功', data);
};
const hospitalLogin = async () => {
  const data = await api.hospitalLogin(hospitalLoginForm);
  hospitalToken.value = data.token || '';
  show('医院登录成功', data);
};
const loadPortalAppointments = async () => {
  const data = await api.hospitalPortalAppointments(hospitalToken.value);
  show('医院预约列表', data);
};
const loadPortalPet = async () => {
  const data = await api.hospitalPortalPet(hospitalToken.value, portalPetId.value);
  show('医院端宠物详情', data);
};
const syncPetHealth = async () => {
  const data = await api.hospitalSyncPetHealth(hospitalToken.value, syncForm);
  show('同步宠物健康成功', data);
};
</script>
<style scoped>
.page { padding: 20rpx; }
.ipt {
  background: #f7f8fa;
  border-radius: 12rpx;
  margin-bottom: 12rpx;
  padding: 14rpx;
}
.result-box {
  max-height: 420rpx;
  white-space: pre-wrap;
  word-break: break-all;
  background: #f7f8fa;
  border-radius: 12rpx;
  padding: 12rpx;
}
button { margin-bottom: 10rpx; }
</style>
