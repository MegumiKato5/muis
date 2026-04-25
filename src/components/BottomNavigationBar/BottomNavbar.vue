<template>

  <div
    class="Bottom_navigation_bar"
     v-show="$store.state.user.BottomNavbar"
  >
    <playBar></playBar>
    <TabBar></TabBar>
  </div>
</template>

<script>
import playBar from './PlayBar.vue'
import TabBar from './TabBar.vue'
export default {
  components: {
    playBar,
    TabBar
  }

}
</script>

<style>
.Bottom_navigation_bar {
  width: 100vw;
  height: 22.33vw;
  position: fixed;
  bottom: 0;
  left: 0;
  background-color: red; /* 测试色，看得见就是成功 */
  z-index: 999999;
}
</style>
