<template>
  <div class="MainPage">
    <!-- 移动端导航菜单 -->
    <div class="mobile-menu" id="mobile-menu">
      <nav class="mobile-nav-links">
        <a href="#" class="mobile-nav-link" v-for="item in MainPage_header_uaule" :key="item.id">{{ item.title }}</a>
      </nav>
    </div>

    <!-- 顶部导航栏 -->
    <div class="Top_navigationbar_bottom">
      <!-- 搜索框（现在在最上方） -->
      <div class="search-container" @click="Page_Redirect('/SearchMusicPage')">
        <input type="text" placeholder="搜索音乐、歌手、歌词" class="search-input">
        <i class="fa fa-search search-icon"></i>
      </div>

      <!-- 头像 + 用户名（搜索栏下方） -->
      <div class="user-info">
        <div class="MainPage_profilePicture"></div>
        <div class="username">Hi !{{ $store.state.user.username }}
          <Span v-if="$store.state.user.nowtime>0">凌晨了祝好梦</Span>
         <Span v-else-if="$store.state.user.nowtime>5">早上好</Span>
         <Span v-else-if="$store.state.user.nowtime>10">中午好</Span>
         <Span v-else-if="$store.state.user.nowtime>12">下午好</Span>
          <Span v-else-if="$store.state.user.nowtime>18">晚上好</Span>
        </div>
      </div>
    </div>

    <!-- 轮播图 -->
    <div class="carousel-container">
      <CarouselImage class="carousel-image" />
    </div>

    <!-- 推荐歌单 -->
    <div class="Recommended_playlists">
      <div class="section-header">
        <h2 class="section-title">推荐歌单</h2>
        <a href="#" class="section-more">更多</a>
      </div>
      <div class="playlist-grid">
        <div class="playlist-card" v-for="item in Recommended_playlists" :key="item.id" @click="Page_Redirect('/PlayPage')">
          <div class="playlist-cover">
            <img :src="item.src" alt="歌单封面" class="playlist-image">
            <div class="playlist-views">
              <i class="fa fa-headphones"></i> 2.3万
            </div>
            <div class="playlist-hover"></div>
          </div>
          <p class="playlist-title">{{ item.title }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CarouselImage from '../components/CarouselImage.vue'
import BottomNavigationBar from '../components/BottomNavigationBar/BottomNavbar.vue'

export default {
  name: 'HomeView',
  data () {
    return {
      MainPage_header_uaule: [
        { id: 1, title: '推荐' },
        { id: 2, title: '乐管' },
        { id: 3, title: '疗愈' },
        { id: 4, title: 'ai唱' },
        { id: 5, title: 'ai作歌' },
        { id: 6, title: 'ai互动' },
        { id: 7, title: '演出ing' },
        { id: 8, title: '音乐人' },
        { id: 9, title: '儿童' }
      ],
      Recommended_playlists: [
        { id: 1, title: '可塑性记忆', src: require('@/assets/Background/91BED4A42BDE3EC19CC95F1633322AE9.jpg') },
        { id: 2, title: '可塑性记忆', src: require('@/assets/Background/91BED4A42BDE3EC19CC95F1633322AE9.jpg') },
        { id: 3, title: '可塑性记忆', src: require('@/assets/Background/91BED4A42BDE3EC19CC95F1633322AE9.jpg') },
        { id: 4, title: '可塑性记忆', src: require('@/assets/Background/91BED4A42BDE3EC19CC95F1633322AE9.jpg') },
        { id: 5, title: '可塑性记忆', src: require('@/assets/Background/91BED4A42BDE3EC19CC95F1633322AE9.jpg') },
        { id: 6, title: '可塑性记忆', src: require('@/assets/Background/91BED4A42BDE3EC19CC95F1633322AE9.jpg') }
      ]
    }
  },
  components: {
    CarouselImage,
    BottomNavigationBar
  },
  methods: {
    Page_Redirect (page) {
      this.$router.push(page)
      console.log(this.$store.state.user.uersrid)
    }
  }
}
</script>

<style lang="less" scoped>
/* 基础重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 主页面 */
.MainPage {
  width: 100vw;
  min-height: 100vh;
  padding-bottom: 130px;
  margin: 0 auto;
  background-color: #f8f8f8;
  font-size: 3.733vw;
}

/* 顶部导航栏：改为垂直布局，吸顶 */
.Top_navigationbar_bottom {
  position: fixed;
  top: 12vw;
  left: 2.667vw;
  right: 2.667vw;
  display: flex;
  flex-direction: column; /* 垂直排列：搜索框在上，用户信息在下 */
  z-index: 99;

  gap: 3vw; /* 搜索框和用户信息之间的间距 */
}

/* 搜索框容器 */
.search-container {
  position: relative;
  width: 100%; /* 占满导航栏宽度 */
}

.search-input {
  width: 100%;
  padding-left: 8vw;
  padding-right: 3.2vw;
  padding-top: 2.133vw;
  padding-bottom: 2.133vw;
  border-radius: 9999px;
  background-color: #f3f4f6;
  font-size: 3.733vw;
  outline: none;
  border: none;
  transition: all 0.15s ease-in-out;
}

.search-input:focus {
  box-shadow: 0 0 0 0.533vw rgba(22, 93, 255, 0.3);
}

.search-icon {
  position: absolute;
  left: 2.667vw;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
  font-size: 4.267vw;
}

/* 头像 + 用户名 容器（搜索栏下方） */
.user-info {
  display: flex;
  align-items: center;
  width: 100%;
}

/* 头像样式 */
.MainPage_profilePicture {
  width: 8.4vw;
  height: 8.4vw;
  background-image: url(http://localhost:8080/static/img/88F19096F33BDA8BC9D36DECF9BE88AA.e12198b4.png);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 50%;
  flex-shrink: 0;
}

/* 用户名样式 */
.username {
  font-size: 3.7vw;
  font-weight: 500;
  color: #333;
  margin-left: 2vw;
  white-space: nowrap;
}

/* 轮播图容器：给顶部导航留出足够空间 */
.carousel-container {
  width: 100%;
  padding-top: 35vw;
  display: flex;
  justify-content: center;
  align-items: center;
  padding-left: 2.667vw;
  padding-right: 2.667vw;
}

.carousel-image {
  width: 90.667vw;
  height: 40vw; /* 固定正常高度 */
  border-radius: 2.133vw;
  overflow: hidden; /* 隐藏超出部分 */
  background-color: aqua;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover; /* 图片不变形 */
  }
}

/* 推荐歌单区域 */
.Recommended_playlists {
  width: 90.667vw;
  margin: 4vw auto 0;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4vw;
}

.section-title {
  font-size: 4.8vw;
  font-weight: 600;
  color: #333;
}

.section-more {
  font-size: 3.2vw;
  color: #999;
  text-decoration: none;
}

.playlist-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(40vw, 1fr));
  gap: 4vw;
}

.playlist-card {
  position: relative;
}

.playlist-cover {
  position: relative;
  border-radius: 1.067vw;
  overflow: hidden;
  aspect-ratio: 1/1;
  margin-bottom: 2.133vw;
}

.playlist-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease-in-out;
}

.playlist-card:hover .playlist-image {
  transform: scale(1.05);
}

.playlist-views {
  position: absolute;
  top: 2.133vw;
  right: 2.133vw;
  background-color: rgba(0, 0, 0, 0.5);
  color: white;
  font-size: 2.667vw;
  padding: 0.533vw 1.6vw;
  border-radius: 9999px;
  display: flex;
  align-items: center;
}

.playlist-views i {
  margin-right: 0.8vw;
}

.playlist-hover {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.3);
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
  display: flex;
  align-items: center;
  justify-content: center;
}

.playlist-card:hover .playlist-hover {
  opacity: 1;
}

.play-button {
  width: 12vw;
  height: 12vw;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: translateY(4vw);
  transition: transform 0.3s ease-in-out;
}

.playlist-card:hover .play-button {
  transform: translateY(0);
}

.play-button i {
  color: #165DFF;
  font-size: 4.8vw;
}

.playlist-title {
  font-size: 3.2vw;
  font-weight: 500;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  width: 100%;
  color: #333;
}

/* 移动端菜单 */
.mobile-menu {
  position: fixed;
  top: 2vw;
  left: 0;
  right: 0;
  background-color: white;
  border-top: 1px solid #eee;
  padding: 2.667vw 0;
  box-shadow: 0 0.533vw 2.667vw rgba(0, 0, 0, 0.05);
  z-index: 45;
}

.mobile-nav-links {
  display: flex;
  overflow-x: auto;
  width: 100%;
  padding: 0 2.667vw;
  gap: 4vw;
  -webkit-overflow-scrolling: touch;
}

.mobile-nav-link {
  color: #333;
  text-decoration: none;
  white-space: nowrap;
  padding-bottom: 1.067vw;
  border-bottom: 1px solid #eee;
  font-size: 3.733vw;
}

.mobile-nav-link:last-child {
  border-bottom: none;
}

.mobile-nav-link.active {
  color: #165DFF;
  font-weight: 500;
}

/* 响应式适配 */
@media screen and (min-width: 768px) {
  .MainPage {
    font-size: 2.5vw;
    max-width: 1200px;
    margin: 0 auto;
  }

  .Top_navigationbar_bottom {
    top: 1vw;
    left: 5vw;
    right: 5vw;
    gap: 2vw;
  }

  .MainPage_profilePicture {
    width: 4vw;
    height: 4vw;
  }

  .username {
    font-size: 2.5vw;
  }

  .search-input {
    font-size: 2.5vw;
    padding-left: 6vw;
  }

  .carousel-container {
    padding-top: 20vw;
  }

  .carousel-image {
    width: 80vw;
    height: 28vw;
    max-width: 800px;
  }

  .playlist-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 2vw;
  }

  .playlist-title {
    font-size: 2.5vw;
  }
}

@media screen and (min-width: 1024px) {
  .playlist-grid {
    grid-template-columns: repeat(6, 1fr);
  }

  .carousel-image {
    width: 70vw;
    height: 24vw;
    max-width: 900px;
  }
}

@media screen and (max-width: 320px) {
  .MainPage {
    font-size: 4vw;
  }

  .carousel-container {
    padding-top: 40vw;
  }

  .carousel-image {
    width: 95vw;
    height: 42vw;
  }

  .playlist-grid {
    gap: 2vw;
  }
}
</style>
