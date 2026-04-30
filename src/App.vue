<script>
export default {
  onLaunch() {
    console.log('Pet Front Launch');
  }
};
</script>
<style lang="scss">
@import './uni.scss';
page {
  background: #f7f8fa;
  color: #2f3542;
  font-size: 28rpx;
}
.card {
  background: #ffffff;
  border-radius: 24rpx;
  padding: 24rpx;
  box-shadow: 0 8rpx 28rpx rgba(255, 126, 138, 0.08);
}
.section-title {
  font-size: 32rpx;
  font-weight: 600;
  margin-bottom: 20rpx;
}
button {
  height: 72rpx;
  line-height: 72rpx;
  font-size: 26rpx;
  font-weight: 600;
  border-radius: 18rpx;
  padding: 0 28rpx;
  display: block;
  text-align: center;
  box-sizing: border-box;
  width: auto;
}
button::after {
  border: none;
}
button[size='mini'] {
  height: 56rpx;
  line-height: 56rpx;
  font-size: 22rpx;
  border-radius: 999rpx;
  padding: 0 22rpx;
}
.btn-primary {
  background: linear-gradient(120deg, #ffb36b, #ff8a3d);
  color: #fff;
  border-radius: 16rpx;
  font-size: 26rpx;
  font-weight: 700;
  width: 100%;
  height: 74rpx;
  line-height: 74rpx;
  box-shadow: 0 10rpx 22rpx rgba(255, 138, 61, 0.2);
}
.btn-primary[size='mini'] {
  width: auto;
  height: 56rpx;
  line-height: 56rpx;
  border-radius: 999rpx;
  box-shadow: none;
}
.btn-primary[disabled] {
  opacity: 0.65;
}
.text-muted {
  color: #8a8f99;
}
</style>
