<template>
  <view class="page">
    <view class="card search-wrap">
      <picker :range="categories" range-key="name" @change="onCategoryChange">
        <view class="picker">{{ categoryText }}</view>
      </picker>
      <view class="search-box">
        <text class="search-icon">搜</text>
        <input v-model="keyword" placeholder="搜索商品名称" @confirm="load" />
      </view>
      <button size="mini" class="search-btn" @click="load">搜索</button>
    </view>
    <view class="list-wrap" v-if="list.length">
      <view class="card product-card" v-for="item in list" :key="item.id" @click="detail(item.id)">
        <view class="cover">{{ (item.name || '宠').slice(0, 1) }}</view>
        <view class="content">
          <view class="name">{{ item.name }}</view>
          <view class="desc text-muted">{{ item.description || '暂无描述' }}</view>
          <view class="row">
            <text class="price">¥{{ Number(item.price).toFixed(2) }}</text>
            <text class="stock">库存 {{ item.stock }}</text>
          </view>
          <button size="mini" class="btn-primary buy-btn" @click.stop="addCart(item.id)">加入购物车</button>
        </view>
      </view>
    </view>
    <view v-else class="empty card text-muted">暂无商品，换个关键词试试吧</view>
  </view>
</template>
<script setup>
import { computed, ref, onMounted } from 'vue';
import { api } from '../../api';
const list = ref([]);
const keyword = ref('');
const categories = ref([]);
const categoryId = ref('');
const categoryText = computed(() => {
  const c = categories.value.find((v) => v.id === categoryId.value);
  return c ? c.name : '全部分类';
});
const load = async () => {
  const data = await api.products({
    keyword: keyword.value || undefined,
    categoryId: categoryId.value || undefined,
    limit: 50
  });
  list.value = data || [];
};
const loadCategories = async () => {
  categories.value = await api.productCategories();
};
const onCategoryChange = (e) => {
  const idx = Number(e.detail.value);
  categoryId.value = categories.value[idx]?.id || '';
  load();
};
const detail = (id) => uni.navigateTo({ url: `/pages/product-detail/product-detail?id=${id}` });
const addCart = async (productId) => {
  await api.cartAdd(productId, 1);
  uni.showToast({ title: '已加入购物车', icon: 'success' });
};
onMounted(async () => {
  await loadCategories();
  await load();
});
</script>
<style scoped>
.page { padding: 20rpx; background: #fff7f8; min-height: 100vh; }
.search-wrap {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-bottom: 16rpx;
  border: 1rpx solid #ffe6e1;
}
.picker {
  background: #fff0ec;
  border-radius: 12rpx;
  padding: 14rpx;
  min-width: 140rpx;
}
.search-box {
  flex: 1;
  background: #fff0ec;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  padding: 0 12rpx;
}
.search-icon {
  width: 34rpx;
  height: 34rpx;
  line-height: 34rpx;
  border-radius: 50%;
  text-align: center;
  font-size: 18rpx;
  color: #8b6a59;
  background: #ffe1d6;
  margin-right: 8rpx;
}
.search-box input {
  flex: 1;
  padding: 14rpx 6rpx 14rpx 0;
}
.search-btn {
  border-radius: 12rpx;
  background: #ffd7c7;
  color: #7a4f41;
}
.list-wrap {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}
.product-card {
  border: 1rpx solid #ffe6e1;
  display: flex;
  gap: 14rpx;
}
.cover {
  width: 112rpx;
  height: 112rpx;
  border-radius: 16rpx;
  flex-shrink: 0;
  background: linear-gradient(135deg, #ffb89f, #ff916f);
  color: #fff;
  font-size: 42rpx;
  font-weight: 700;
  text-align: center;
  line-height: 112rpx;
}
.content {
  min-width: 0;
  flex: 1;
}
.name { font-weight: 700; font-size: 30rpx; }
.desc { margin: 10rpx 0; }
.row { display: flex; justify-content: space-between; margin-bottom: 12rpx; align-items: center; }
.price { color: #ff764c; font-weight: 700; }
.stock {
  font-size: 22rpx;
  color: #7f8792;
  background: #fff2ee;
  border-radius: 999rpx;
  padding: 4rpx 10rpx;
}
.buy-btn {
  margin: 0;
  height: 56rpx;
  line-height: 56rpx;
  border-radius: 999rpx;
  font-size: 22rpx;
}
.empty { text-align: center; margin-top: 40rpx; border: 1rpx solid #ffe6e1; }
</style>
