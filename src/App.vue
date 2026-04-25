<template>
  <div id="app">
    <!-- 路由出口：所有路由组件（登录、首页）都会渲染在这里 -->
    <router-view></router-view>
    <!-- 底部导航：添加类名，统一样式管理 -->
    <bottom-navbar class="bottom-nav" ></bottom-navbar>
  </div>
</template>

<script>
// 导入底部导航组件
import BottomNavbar from './components/BottomNavigationBar/BottomNavbar.vue'

export default {
  name: 'App',
  components: {
    BottomNavbar // 注册组件
  }
}
</script>

<style lang="less" scoped>
/* 全局基础重置：优先级最高，解决默认样式问题 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 根容器核心样式：解决内容被底部导航遮挡 + 适配所有屏幕 */
#app {
  width: 100vw; /* 用vw适配移动端屏幕宽度 */
  min-height: 100vh; /* 最小高度占满屏幕，内容超出可滚动 */
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  /* 关键：给底部导航留出空间，避免内容被遮挡 */
  padding-bottom: 22.33vw;
  /* 兜底：大屏固定高度，避免vw单位过大 */
  padding-bottom: 130px;
  position: relative; /* 为子元素绝对定位提供上下文 */
}

/* 响应式背景优化 */
.responsive-bg {
  background-attachment: scroll;
}

.fixed-bg {
  background-attachment: fixed;
}

/* 底部导航样式：统一管理，适配不同屏幕 */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100vw;
  height: 22.33vw; /* 移动端自适应高度 */
   /* 大屏最大高度限制 */
  background-color: #fff;
  z-index: 99; /* 确保在最上层 */
  box-shadow: 0 -0.5vw 2vw rgba(0, 0, 0, 0.05); /* 顶部阴影，提升层级 */

  /* 大屏适配：居中显示，优化视觉 */
  @media (min-width: 768px) {
    max-width: 1200px;
    left: 50%;
    transform: translateX(-50%);
    border-radius: 1.067vw 1.067vw 0 0; /* 大屏圆角优化 */
  }

  /* 小屏适配：缩短高度 */
  @media (max-width: 320px) {
    height: 20vw;
    max-height: 100px;
  }
}

/* 媒体查询：移动端背景优化 */
@media (max-width: 768px) {
  .responsive-bg {
    background-attachment: scroll;
  }

  /* 移动端重新指定padding-bottom，确保适配 */
  #app {
    padding-bottom: 22.33vw;
  }
}
</style>
