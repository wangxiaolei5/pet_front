<template>
  <view class="page">
    <view class="hero card">
      <view class="hero-bg-dot hero-bg-dot-a"></view>
      <view class="hero-bg-dot hero-bg-dot-b"></view>
      <view class="hero-head">
        <view>
          <view class="hero-greet">{{ greeting }}，看今天的健康安排</view>
          <view class="hero-title">萌宠生活</view>
          <view class="hero-sub">宠物健康、商品服务、预约管理一站完成</view>
        </view>
        <button size="mini" class="hero-login-btn" @click="go(token ? '/pages/user/user' : '/pages/dev-login/index')">
          {{ token ? '我的中心' : '开发登录' }}
        </button>
      </view>
      <view class="hero-stats">
        <view class="hero-stat">
          <view class="hero-stat-num">{{ reminderSummary.pending }}</view>
          <view class="hero-stat-label">待处理提醒</view>
        </view>
        <view class="hero-stat" :class="{ urgent: reminderSummary.urgent > 0 }">
          <view class="hero-stat-num">{{ reminderSummary.urgent }}</view>
          <view class="hero-stat-label">高优先提醒</view>
        </view>
        <view class="hero-stat">
          <view class="hero-stat-num">{{ recommendView.length }}</view>
          <view class="hero-stat-label">推荐商品</view>
        </view>
      </view>
      <view class="hero-note">{{ statusText }}</view>
      <view class="hero-chips">
        <view class="hero-chip" @click="go('/pages/dev-login/index')">登录解锁个性提醒</view>
        <view class="hero-chip">{{ token ? '状态平稳' : '状态平稳' }}</view>
        <view class="hero-chip">完善档案获推荐</view>
      </view>
    </view>

    <view class="panel card">
      <view class="panel-head">
        <view class="panel-title">快捷入口</view>
        <view class="panel-sub">高频功能一键直达</view>
      </view>
      <view class="quick-grid">
        <view
          v-for="item in quickActions"
          :key="item.title"
          class="quick-item"
          :class="item.theme"
          @click="go(item.url)"
        >
          <view class="quick-icon">{{ item.icon }}</view>
          <view class="quick-title">{{ item.title }}</view>
          <view class="quick-desc">{{ item.desc }}</view>
          <view class="quick-link">立即进入 ></view>
        </view>
      </view>
    </view>

    <view class="panel card">
      <view class="panel-head">
        <view>
          <view class="panel-title">健康提醒</view>
          <view class="panel-sub">按时间优先处理，避免遗漏</view>
        </view>
        <view class="panel-link" @click="go('/pages/reminders/index')">查看提醒</view>
      </view>
      <view class="reminder-summary">
        <view class="summary-item">
          <view class="summary-label">疫苗到期</view>
          <view class="summary-num">{{ typeCounter.vaccine }}</view>
        </view>
        <view class="summary-item">
          <view class="summary-label">驱虫提醒</view>
          <view class="summary-num">{{ typeCounter.deworm }}</view>
        </view>
        <view class="summary-item">
          <view class="summary-label">复查提醒</view>
          <view class="summary-num">{{ typeCounter.followup }}</view>
        </view>
      </view>
      <view v-if="reminderLoading" class="text-muted state-row">提醒加载中...</view>
      <view v-else-if="reminderView.length === 0" class="text-muted state-row">暂无提醒，记得及时新增健康计划</view>
      <view v-else class="reminder-list">
        <view
          v-for="item in reminderView"
          :key="item.id"
          class="reminder-item"
          :class="item.urgencyClass"
        >
          <view class="reminder-main">
            <view class="reminder-top">
              <view class="type-tag">{{ item.typeText }}</view>
              <view class="urgency-tag" :class="item.urgencyClass">{{ item.urgencyText }}</view>
            </view>
            <view class="reminder-title">{{ item.title }}</view>
            <view class="reminder-time text-muted">{{ item.timeText }}</view>
          </view>
          <view class="reminder-arrow">></view>
        </view>
      </view>
    </view>

    <view class="panel card">
      <view class="panel-head">
        <view>
          <view class="panel-title">推荐商品</view>
          <view class="panel-sub">根据宠物档案为你精选</view>
        </view>
        <view class="panel-link" @click="go('/pages/product-list/product-list')">更多商品</view>
      </view>
      <view v-if="recommendLoading" class="text-muted state-row">推荐加载中...</view>
      <view v-else-if="recommendView.length === 0" class="text-muted state-row">暂无推荐，完善档案后会更精准</view>
      <scroll-view v-else class="recommend-scroll" scroll-x enable-flex>
        <view
          v-for="item in recommendView"
          :key="item.id"
          class="recommend-card"
          @click="go(`/pages/product-detail/product-detail?id=${item.id}`)"
        >
          <view class="recommend-cover">{{ item.shortName }}</view>
          <view class="recommend-name">{{ item.name }}</view>
          <view class="recommend-reason text-muted">{{ item.reason }}</view>
          <view class="recommend-foot">
            <view class="recommend-price">¥{{ item.price }}</view>
            <button size="mini" class="recommend-btn" @click.stop="quickAddToCart(item.id)">加购</button>
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script setup>
import { computed, ref } from 'vue';
import { onPullDownRefresh, onShow } from '@dcloudio/uni-app';
import { api } from '../../api';
import { STORAGE_KEYS } from '../../utils/auth';

const TAB_PAGES = new Set([
  '/pages/index/index',
  '/pages/product-list/product-list',
  '/pages/hospital-list/hospital-list',
  '/pages/user/user'
]);

const quickActions = [
  { title: '商品选购', desc: '主粮/用品', url: '/pages/product-list/product-list', icon: '购', theme: 'theme-warm' },
  { title: '宠物档案', desc: '成长记录', url: '/pages/pet-profile/pet-profile', icon: '档', theme: 'theme-pink' },
  { title: '医院预约', desc: '附近医院', url: '/pages/hospital-list/hospital-list', icon: '医', theme: 'theme-blue' },
  { title: '收货地址', desc: '地址管理', url: '/pages/address/address', icon: '址', theme: 'theme-green' }
];

const token = ref('');
const recommendLoading = ref(false);
const reminderLoading = ref(false);
const recommendationList = ref([]);
const reminderList = ref([]);

const greeting = computed(() => {
  const hour = new Date().getHours();
  if (hour < 11) return '早安';
  if (hour < 18) return '中午好';
  return '晚安';
});

const reminderView = computed(() => {
  const now = Date.now();
  return reminderList.value.slice(0, 4).map((item) => {
    const time = item.remindAt || item.dueAt || item.reminderTime || item.createdAt || '';
    const ts = time ? new Date(time).getTime() : 0;
    const diff = ts ? ts - now : 0;
    let urgencyClass = 'normal';
    let urgencyText = '正常';
    if (ts && diff < 0) {
      urgencyClass = 'expired';
      urgencyText = '已逾期';
    } else if (ts && diff <= 1000 * 60 * 60 * 24 * 3) {
      urgencyClass = 'soon';
      urgencyText = '临近';
    }
    const rawType = String(item.type || item.reminderType || '').toLowerCase();
    let typeText = '健康提醒';
    if (rawType.includes('vacc')) typeText = '疫苗';
    if (rawType.includes('deworm')) typeText = '驱虫';
    if (rawType.includes('follow')) typeText = '复查';
    return {
      id: item.id,
      title: item.title || item.content || '健康计划提醒',
      timeText: time ? new Date(time).toLocaleDateString() : '待安排',
      urgencyClass,
      urgencyText,
      typeText
    };
  });
});

const reminderSummary = computed(() => ({
  pending: reminderList.value.length,
  urgent: reminderView.value.filter((v) => v.urgencyClass !== 'normal').length
}));

const typeCounter = computed(() => {
  const result = { vaccine: 0, deworm: 0, followup: 0 };
  reminderList.value.forEach((item) => {
    const type = String(item.type || item.reminderType || '').toLowerCase();
    if (type.includes('vacc')) result.vaccine += 1;
    else if (type.includes('deworm')) result.deworm += 1;
    else if (type.includes('follow')) result.followup += 1;
  });
  return result;
});

const recommendView = computed(() =>
  recommendationList.value.slice(0, 8).map((item) => ({
    id: item.id,
    name: item.name || '精选商品',
    reason: item.reason || '匹配宠物健康需求',
    price: Number(item.price || 0).toFixed(2),
    shortName: (item.name || '宠').slice(0, 1)
  }))
);

const statusText = computed(() => {
  if (!token.value) return '登录后可同步宠物档案与健康提醒';
  if (reminderSummary.value.urgent > 0) return `当前有 ${reminderSummary.value.urgent} 条提醒需要优先处理`;
  return '今日状态平稳，继续保持良好照护习惯';
});

const go = (url) => {
  if (TAB_PAGES.has(url)) {
    uni.switchTab({ url });
    return;
  }
  uni.navigateTo({ url });
};

const loadRecommendations = async () => {
  recommendLoading.value = true;
  try {
    const data = await api.recommendations(8);
    recommendationList.value = data.items || data || [];
  } catch (e) {
    recommendationList.value = [];
  } finally {
    recommendLoading.value = false;
  }
};

const loadReminders = async () => {
  if (!token.value) {
    reminderList.value = [];
    return;
  }
  reminderLoading.value = true;
  try {
    const data = await api.healthReminders();
    reminderList.value = data.items || data || [];
  } catch (e) {
    reminderList.value = [];
  } finally {
    reminderLoading.value = false;
  }
};

const refreshAll = async () => {
  token.value = uni.getStorageSync(STORAGE_KEYS.token) || '';
  await Promise.all([loadRecommendations(), loadReminders()]);
};

const quickAddToCart = async (productId) => {
  if (!token.value) {
    uni.showToast({ title: '请先登录', icon: 'none' });
    go('/pages/dev-login/index');
    return;
  }
  try {
    await api.cartAdd(productId, 1);
    uni.showToast({ title: '已加入购物车', icon: 'success' });
  } catch (e) {
    uni.showToast({ title: '加入失败，请稍后重试', icon: 'none' });
  }
};

onShow(refreshAll);
onPullDownRefresh(async () => {
  await refreshAll();
  uni.stopPullDownRefresh();
});
</script>

<style scoped>
.page {
  min-height: 100vh;
  padding: 20rpx;
  background: linear-gradient(180deg, #fff6f3 0%, #fffaf7 38%, #fff 100%);
}
.hero {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #ffbb94, #ff9878);
  border: 1rpx solid #ffcfbb;
  margin-bottom: 14rpx;
}
.hero-bg-dot {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.16);
}
.hero-bg-dot-a {
  width: 130rpx;
  height: 130rpx;
  right: -24rpx;
  top: -32rpx;
}
.hero-bg-dot-b {
  width: 88rpx;
  height: 88rpx;
  right: 46rpx;
  bottom: 92rpx;
}
.hero-head {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  gap: 14rpx;
}
.hero-greet {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.92);
  font-weight: 600;
}
.hero-title {
  margin-top: 4rpx;
  color: #fff;
  font-weight: 700;
  font-size: 48rpx;
}
.hero-sub {
  margin-top: 6rpx;
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.94);
}
.hero-login-btn {
  margin: 0;
  background: rgba(255, 255, 255, 0.25);
  color: #fff;
  border-radius: 999rpx;
  border: 1rpx solid rgba(255, 255, 255, 0.42);
}
.hero-stats {
  margin-top: 20rpx;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12rpx;
}
.hero-stat {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 16rpx;
  padding: 12rpx;
}
.hero-stat.urgent {
  box-shadow: inset 0 0 0 2rpx rgba(255, 255, 255, 0.5);
}
.hero-stat-num {
  color: #fff;
  font-size: 42rpx;
  font-weight: 700;
  line-height: 1.1;
}
.hero-stat-label {
  margin-top: 4rpx;
  color: rgba(255, 255, 255, 0.92);
  font-size: 22rpx;
}
.hero-note {
  margin-top: 14rpx;
  padding: 12rpx 14rpx;
  border-radius: 14rpx;
  background: rgba(255, 255, 255, 0.22);
  color: #fff;
  font-size: 24rpx;
}
.hero-chips {
  margin-top: 14rpx;
  display: flex;
  gap: 8rpx;
  flex-wrap: wrap;
}
.hero-chip {
  font-size: 22rpx;
  color: #fff;
  border: 1rpx solid rgba(255, 255, 255, 0.45);
  padding: 6rpx 12rpx;
  border-radius: 999rpx;
}
.panel {
  border: 1rpx solid #ffe7de;
  margin-bottom: 14rpx;
}
.panel-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14rpx;
}
.panel-title {
  font-size: 36rpx;
  color: #2e3640;
  font-weight: 700;
}
.panel-sub {
  margin-top: 2rpx;
  color: #9ba3af;
  font-size: 24rpx;
}
.panel-link {
  color: #ff8a3d;
  background: #fff2eb;
  border-radius: 999rpx;
  font-size: 24rpx;
  font-weight: 600;
  padding: 8rpx 16rpx;
}
.quick-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12rpx;
}
.quick-item {
  border-radius: 18rpx;
  padding: 18rpx;
  border: 1rpx solid #ffe4db;
  background: #fffaf8;
}
.quick-icon {
  width: 38rpx;
  height: 38rpx;
  line-height: 38rpx;
  text-align: center;
  border-radius: 50%;
  color: #fff;
  font-size: 22rpx;
  font-weight: 700;
}
.quick-title {
  margin-top: 10rpx;
  font-size: 34rpx;
  font-weight: 700;
  color: #303742;
}
.quick-desc {
  color: #8e96a2;
  font-size: 24rpx;
  margin-top: 2rpx;
}
.quick-link {
  margin-top: 10rpx;
  color: #7b8794;
  font-size: 24rpx;
}
.theme-warm .quick-icon { background: #ff9a59; }
.theme-pink .quick-icon { background: #f77ca0; }
.theme-blue .quick-icon { background: #6194ff; }
.theme-green .quick-icon { background: #42b98d; }
.reminder-summary {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10rpx;
}
.summary-item {
  background: #fff7f2;
  border: 1rpx solid #ffe8dd;
  border-radius: 14rpx;
  padding: 12rpx;
}
.summary-label {
  font-size: 24rpx;
  color: #7f8894;
}
.summary-num {
  margin-top: 4rpx;
  color: #ff7c45;
  font-size: 40rpx;
  font-weight: 700;
}
.state-row {
  padding: 18rpx 0;
}
.reminder-list {
  margin-top: 8rpx;
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}
.reminder-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1rpx solid #ffe9e1;
  border-radius: 14rpx;
  padding: 14rpx;
  background: #fff;
}
.reminder-item.soon {
  border-color: #ffd6b8;
  background: #fff8f2;
}
.reminder-item.expired {
  border-color: #ffc5c5;
  background: #fff6f6;
}
.reminder-top {
  display: flex;
  gap: 8rpx;
}
.type-tag,
.urgency-tag {
  font-size: 20rpx;
  border-radius: 999rpx;
  padding: 4rpx 10rpx;
}
.type-tag {
  color: #7a6872;
  background: #f9f0f3;
}
.urgency-tag {
  color: #6f7784;
  background: #eef2f7;
}
.urgency-tag.soon {
  color: #a86700;
  background: #ffefd8;
}
.urgency-tag.expired {
  color: #b55050;
  background: #ffe3e3;
}
.reminder-title {
  margin-top: 8rpx;
  font-size: 28rpx;
  font-weight: 600;
  color: #313944;
}
.reminder-time {
  margin-top: 2rpx;
  font-size: 22rpx;
}
.reminder-arrow {
  color: #b7c0cd;
  font-size: 26rpx;
}
.recommend-scroll {
  white-space: nowrap;
}
.recommend-card {
  display: inline-flex;
  flex-direction: column;
  width: 260rpx;
  margin-right: 12rpx;
  border: 1rpx solid #ffe9df;
  border-radius: 16rpx;
  padding: 14rpx;
  background: #fff;
}
.recommend-card:last-child {
  margin-right: 0;
}
.recommend-cover {
  width: 86rpx;
  height: 86rpx;
  border-radius: 14rpx;
  background: linear-gradient(135deg, #ffb496, #ff936e);
  color: #fff;
  text-align: center;
  line-height: 86rpx;
  font-size: 34rpx;
  font-weight: 700;
}
.recommend-name {
  margin-top: 10rpx;
  font-size: 28rpx;
  color: #2d3540;
  font-weight: 700;
}
.recommend-reason {
  margin-top: 4rpx;
  font-size: 22rpx;
  height: 62rpx;
}
.recommend-foot {
  margin-top: 10rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.recommend-price {
  color: #ff7e3f;
  font-size: 30rpx;
  font-weight: 700;
}
.recommend-btn {
  margin: 0;
  border-radius: 999rpx;
  background: #ffe7dc;
  color: #8a4a39;
}
</style>
