<template>
  <div class="SongListPage">
    <!-- 顶部导航 + 返回按钮 -->
    <div class="SongListPage_top">
      <img
        class="Song_list_exit"
        :src="require('@/assets/log/exit.png')"
        alt="返回"
        @click="Page_Redirect('/HomeView')"
      >

      <header class="navbar">
        <div class="navbar-content">
          <div class="navbar-left">
            <h1 class="nav-title">我的最爱</h1>
          </div>
          <div class="navbar-right">
            <button class="nav-button" @click="Page_Redirect('/SearchMusicPage')">
              <i class="fa fa-search"></i>
            </button>
            <button class="nav-button">
              <i class="fa fa-ellipsis-h"></i>
            </button>
          </div>
        </div>
      </header>
    </div>

    <!-- 歌单封面区 -->
    <main class="SongListPage_main-content">
      <section class="playlist-hero">
        <div class="hero-bg">
          <div class="hero-overlay"></div>
          <div class="hero-content">
            <div class="playlist-cover">
              <img :src="require('@/assets/Background/91BED4A42BDE3EC19CC95F1633322AE9.jpg')" alt="歌单封面">
            </div>
            <div class="playlist-info">
              <span class="playlist-type">歌单</span>
              <h2 class="playlist-title">我的最爱</h2>
              <p class="playlist-meta">{{ SongListPage_song_item.length }} 首歌曲</p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- 歌曲列表区 -->
    <section class="SongListPage_song-list">
      <div class="list-header">
        <h2>歌曲列表</h2>
        <div class="list-controls">
          <div class="control-button">
            <i class="fa fa-clock-o"></i> 时长
          </div>
        </div>
      </div>

      <div class="song-table-container">
        <div
          class="song-item"
          v-for="item in SongListPage_song_item"
          :key="item.id"
            v-on:mounted="gettoggleLike(item)"
        >
          <!-- 整行点击：跳转播放页 -->
          <div
            class="song-item-left"
            @click="MusicNamePassesValue(item); Page_Redirect('/SongListPage')"
          >
            <div class="song-index">{{ item.id + 1 }}</div>
            <div class="song-title-col">
              <div class="song-info">
                <div class="song-cover">
                  <img :src="item.src" alt="歌曲封面">
                </div>
                <div class="song-text">
                  <h3 class="song-name" ref="musicname">{{ item.name }}</h3>
                  <p class="song-artist">{{ item.singer }}</p>
                </div>
                <button class="play-icon">
                  <i class="fa fa-play"></i>
                </button>
              </div>
            </div>
            <div class="song-artist-col">{{ item.singer }}</div>
          </div>

          <div class="like-btn" @click.stop="toggleLike(item)">
  <img
    :src="item.isLike ? require('@/assets/log/love.png') : require('@/assets/log/not_love.png')"
    alt="收藏"
  >
</div>
        </div>
      </div>
    </section>
  </div>
</template>
<script>
import axios from 'axios'
import { loadAllFavoriteStatus } from '@/utils/favorite'
export default {
  name: 'PlayPage',
  data () {
    return {
      SongListPage_song_item: [
        {
          id: 1,
          src: require('@/assets/Background/91BED4A42BDE3EC19CC95F1633322AE9.jpg'),
          name: '戒烟',
          singer: 'Aimer',
          isLike: false
        },
        {
          id: 2,
          src: require('@/assets/Background/91BED4A42BDE3EC19CC95F1633322AE9.jpg'),
          name: 'clannad',
          singer: 'Aimer',
          isLike: false
        },
        {
          id: 3,
          src: require('@/assets/Background/91BED4A42BDE3EC19CC95F1633322AE9.jpg'),
          name: '加藤惠',
          singer: 'Aimer',
          isLike: false
        }
      ]
    }
  },

  // ✅ 一进页面就自动加载所有歌曲的收藏状态
  async created () {
    const user = this.$store.state.user.uersrid
    await loadAllFavoriteStatus(user, this.SongListPage_song_item)
    const favoriteList = await loadAllFavoriteStatus(user, this.SongListPage_song_item)
    console.log(favoriteList)
  },

  methods: {
    Page_Redirect (page) {
      this.$router.push(page)
    },
    MusicNamePassesValue (item) {
      this.$store.commit('player/MusicNamePassesValue', {
        id: item.id,
        src: item.src,
        name: item.name,
        singer: item.singer
      })
      this.$store.commit('player/CurrentPlaylist', this.SongListPage_song_item)
    },

    // ======================
    /// 点击收藏 / 取消收藏
    // ======================
    async toggleLike (item) {
      item.liked = !item.liked
      console.log(item.liked)

      const user = this.$store.state.user.uersrid
      try {
        const res = await axios.post('http://localhost:3000/api/collectSong', {
          userid: user,
          musicid: item.id,
          liked: item.liked
        })
        item.isLike = res.data.favorite
      } catch (err) {
        console.error('收藏失败', err)
      }
    }

    // ======================
    // ✅ 一进页面自动执行：加载所有歌曲的收藏状态
    // ======================

  }
}
</script>

<style lang="less" scoped>
/* 基础重置 + 全局适配 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.SongListPage {
  font-family: 'Inter', sans-serif;
  background-color: white;
  color: black;
  min-height: 100vh;
  width: 100vw;
  padding-bottom: 20px;
  overflow-x: hidden;
}

.SongListPage_top {
  position: relative;
}

.Song_list_exit {
  position: fixed;
  top: 3.2vw;
  left: 3.2vw;
  width: 6.4vw;
  height: 6.4vw;
  max-width: 30px;
  max-height: 30px;
  z-index: 51;
  cursor: pointer;
}

.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  background-color: white;
  box-shadow: 0 0.267vw 1.067vw rgba(0, 0, 0, 0.05);
}

.navbar-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 3.2vw 4.267vw;
}

.navbar-left {
  margin-left: 8vw;
}

.nav-title {
  font-size: 4.267vw;
  font-weight: bold;
}

.navbar-right {
  display: flex;
  align-items: center;
}

.nav-button {
  background: none;
  border: none;
  color: #666;
  font-size: 4.267vw;
  margin-left: 4.267vw;
  cursor: pointer;
  transition: color 0.3s ease;
}

.nav-button:hover {
  color: #165DFF;
}

.SongListPage_main-content {
  max-width: 100vw;
  padding-top: 16vw;
}

.playlist-hero {
  position: relative;
  overflow: hidden;
}

.hero-bg {
  position: relative;
  height: 64vw;
  max-height: 256px;
  background: linear-gradient(to bottom, rgba(22, 93, 255, 0.3), #f8f8f8);
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.5);
}

.hero-content {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 4.267vw;
  z-index: 10;
}

.playlist-cover {
  width: 32vw;
  height: 32vw;
  max-width: 160px;
  max-height: 160px;
  border-radius: 2.133vw;
  overflow: hidden;
  box-shadow: 0 2.667vw 5.333vw rgba(0, 0, 0, 0.15);
  margin-top: 4vw;
}

.playlist-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.playlist-info {
  text-align: center;
}

.playlist-type {
  font-size: 2.667vw;
  color: #165DFF;
  text-transform: uppercase;
  letter-spacing: 0.267vw;
}

.playlist-title {
  font-size: 4.8vw;
  font-weight: bold;
  margin: 2.133vw 0 3.2vw;
}

.playlist-meta {
  font-size: 3.2vw;
  color: #666;
  margin-bottom: 4.267vw;
}

.SongListPage_song-list {
  padding: 4.267vw;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4.267vw;
}

.list-header h2 {
  font-size: 4.267vw;
  font-weight: bold;
}

.list-controls {
  display: flex;
  align-items: center;
  gap: 4.267vw;
  color: #999;
}

.control-button {
  display: flex;
  align-items: center;
  font-size: 3.2vw;
  cursor: pointer;
  transition: color 0.3s ease;
  margin-right: 4vw;
}

.control-button:hover {
  color: #165DFF;
}

.song-table-container {
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

/* ====================== 核心布局修改 ====================== */
.song-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 3.2vw 1.6vw;
  border-bottom: 1px solid #f0f0f0;
  transition: background-color 0.3s ease;
}

.song-item-left {
  flex: 1;
  display: flex;
  align-items: center;
}

.song-item:hover {
  background-color: #f8f8f8;
}

.song-index {
  width: 6.4vw;
  text-align: center;
  font-size: 3.733vw;
  color: #999;
}

.song-title-col {
  flex: 1;
  padding: 0 1.6vw;
}

.song-info {
  display: flex;
  align-items: center;
  width: 100%;
}

.song-cover {
  width: 10.667vw;
  height: 10.667vw;
  max-width: 40px;
  max-height: 40px;
  border-radius: 1.067vw;
  overflow: hidden;
  margin-right: 2.667vw;
}

.song-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.song-text {
  flex: 1;
}

.song-name {
  font-size: 3.733vw;
  font-weight: 500;
  margin-bottom: 0.533vw;
}

.song-artist {
  font-size: 3.2vw;
  color: #999;
}

.play-icon {
  background: none;
  border: none;
  color: #999;
  font-size: 3.2vw;
  opacity: 0;
  transition: opacity 0.3s ease;
  cursor: pointer;
}

.song-item:hover .play-icon {
  opacity: 1;
}

.play-icon:hover {
  color: #165DFF;
}

.song-artist-col {
  width: 20vw;
  font-size: 3.2vw;
  color: #666;
  padding: 0 1.6vw;
}

.song-duration {
  width: 10.667vw;
  text-align: center;
}

.song-duration img {
  width: 6.4vw;
  height: 6.4vw;
  max-width: 30px;
  max-height: 30px;
}

/* ====================== 爱心按钮样式 ====================== */
.like-btn {
  padding: 8px;
  cursor: pointer;

  img {
    width: 5vw;
    height: 5vw;
    max-width: 24px;
    max-height: 24px;
    object-fit: contain;
  }
}

.like-btn .liked {
  color: #ff4444 !important;
}

/* ====================== 响应式 ====================== */
@media screen and (min-width: 768px) {
  .like-btn i {
    font-size: 18px;
  }
}
</style>
