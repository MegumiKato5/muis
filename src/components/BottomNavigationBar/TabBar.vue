<template>
<ul>
  <li  @click="thy(item),bootmage" v-for="item in bottomNavigationBarLi" :key="item.id" >
    <img :src=" item.imges" ref="img">
  <br>{{item.name}}</li>
</ul>

</template>

<script>
export default {

  props: {
    // 数组类型的props
    bootm_age: {
      type: Array, // 类型为数组
      required: true, // 必传项
      default: () => [] // 数组默认值（必须用函数返回）
    }
  },

  data () {
    return {
      liId: 0, // 小驼峰命名，缩进2个空格
      liNew: 0, // 小驼峰命名
      currentIndex: null, // 去掉多余空格，小驼峰
      bottomNavigationBarLi: [ // 小驼峰命名（变量不能用大驼峰/下划线）
        {
          id: 0,
          name: '首页', // 字符串用单引号（ESLint规范）
          imges: require('@/assets/log/Homepage_selection.png'),
          page: './HomeView'
        },
        {
          id: 1,
          name: '直播',
          imges: require('@/assets/log/Live streaming_not_selected.png'),
          page: './HomeView'
        },
        {
          id: 2,
          name: '雷达',
          imges: require('@/assets/log/Radar_not_selected.png'),
          page: './HomeView'
        },
        {
          id: 3,
          name: '社区',
          imges: require('@/assets/log/Community_not_selected.png'),
          page: './HomeView'
        },
        {
          id: 4,
          name: '我的',
          imges: require('@/assets/log/My unselected_ones.png'),
          page: '/MyPage'
        }
      ],
      bottomNavigationBarNot: [ // 小驼峰命名
        { id: 0, imges: require('@/assets/log/Homepage_not_selected.png') },
        { id: 1, imges: require('@/assets/log/Live streaming_not_selected.png') },
        { id: 2, imges: require('@/assets/log/Radar_not_selected.png') },
        { id: 3, imges: require('@/assets/log/Community_not_selected.png') },
        { id: 4, imges: require('@/assets/log/My unselected_ones.png') }
      ],
      bottomNavigationBarOn: [ // 小驼峰命名
        { id: 0, imges: require('@/assets/log/Homepage_selection.png') },
        { id: 1, imges: require('@/assets/log/Live_selection.png') },
        { id: 2, imges: require('@/assets/log/Radar_selection.png') },
        { id: 3, imges: require('@/assets/log/Community_selection.png') },
        { id: 4, imges: require('@/assets/log/My_selection.png') }
      ]
    }
  },
  methods: {
    thy (item) {
      this.$router.push(item.page)

      this.bottomNavigationBarLi.forEach((item, index) => {
        item.imges = this.bottomNavigationBarNot[index].imges
      })

      item.imges = this.bottomNavigationBarOn[item.id].imges
    }
  }
}
</script>

<style scoped>

.Bottom_navigation_bar ul{
  display: flex;
  list-style-type: none;
      width: 100%;
    height: 60px;

}
.Bottom_navigation_bar ul li{
margin-right: 2em;
}
.Bottom_navigation_bar ul li img{
  width: 40px;;
  height: 40px;
}
</style>
