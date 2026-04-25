<template>
  <div class="Carousel_image">
    <ul class="Carousel_image_ul">
      <li v-for="item in Carousel_image_item" :key="item.id">
        <img :src="item.src">
      </li>
    </ul>
    <ul class="tg">
      <li
        class="yd"
        v-for="(item, index) in Carousel_image_item"
        :key="item.id"
        @click="dj(index)"
        :class="{ active: index === currentIndex }"
      ></li>
    </ul>
  </div>
</template>

<script>
export default {
  data () {
    return {
      currentIndex: 0,
      timer: null,
      Carousel_image_item: [
        { id: 1, src: require('@/assets/Background/BCA011AC66CAED59B5434C8F83B4B330.jpg') },
        { id: 2, src: require('@/assets/Background/93E61BF3D9128112C82A4EB4EFAE624A.png') },
        { id: 3, src: require('@/assets/Background/91BED4A42BDE3EC19CC95F1633322AE9.jpg') }
      ],
      NowTime: 0
    }
  },
  mounted () {
    this.getFormattedDateTime()
    this.startCarousel()

    setInterval(() => {
      this.getFormattedDateTime()
    }, 1000)
  },
  beforeDestroy () {
    this.stopCarousel()
  },
  methods: {
    // 获取当前小时
    getFormattedDateTime () {
      this.NowTime = new Date().getHours()
    },

    // 自动轮播
    startCarousel () {
      // 凌晨替换第一张图
      if (this.NowTime >= 0 && this.NowTime < 6) {
        this.Carousel_image_item[0].src = require('@/assets/Background/875C561BBFB7E5D015BF7CFE01EB10FD.jpg')
      }

      this.timer = setInterval(() => {
        this.currentIndex = (this.currentIndex + 1) % this.Carousel_image_item.length
        this.updateCarousel()
      }, 5000)
    },

    // 停止轮播
    stopCarousel () {
      clearInterval(this.timer)
    },

    // 切换轮播
    updateCarousel () {
      const ul = this.$el.querySelector('.Carousel_image_ul')
      if (ul) {
        ul.style.transform = `translateX(-${this.currentIndex * 100}%)`
      }
    },

    // 点击指示器切换
    dj (index) {
      this.stopCarousel()
      this.currentIndex = index
      this.updateCarousel()
      // 停2秒再继续自动轮播
      setTimeout(() => {
        this.startCarousel()
      }, 2000)
    }
  }
}
</script>

<style scoped>
/* 轮播图外层容器 */
.Carousel_image {
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
  border-radius: 10px;
}

/* 图片列表 */
.Carousel_image_ul {
  display: flex;
  width: 100%;
  height: 100%;
  list-style: none;
  padding: 0;
  margin: 0;
  transition: transform 0.5s ease;
}

.Carousel_image_ul li {
  width: 100%;
  height: 100%;
  flex-shrink: 0;
}

.Carousel_image_ul li img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
}

/* 指示器容器 */
.tg {
  position: absolute;
  bottom: 10px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  list-style: none;
  padding: 0;
  margin: 0;
  z-index: 10;
}

/* 指示器圆点 */
.yd {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  transition: all 0.3s;
}

.yd.active {
  background: #ffffff;
  width: 16px;
  border-radius: 4px;
}
</style>
