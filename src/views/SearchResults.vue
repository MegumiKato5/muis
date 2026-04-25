<template>
  <div class="music-app">
    <!-- 手机状态栏 -->
    <div class="status-bar"></div>

    <!-- 顶部导航 -->
    <div class="app-header">
      <div class="back-btn" @click="goBack">←</div>
      <input
        type="text"
        class="search-input"
        v-model="searchKey"
        readonly
      />
    </div>

    <!-- 结果标题 -->
    <div class="result-title">
      搜索结果：<span class="keyword">{{ $store.state.Search.searchText.musicname }}</span>
    </div>

    <!-- 歌曲列表 -->
    <div class="song-list">
      <div class="list-header">
        <div>歌曲</div>
        <div>歌手</div>
        <div>专辑</div>
        <div>时长</div>
      </div>

      <div class="song-item" v-for="item in songList" :key="item.id">
        <div class="song-details">
          <div class="song-name">
            <div class="song-title">{{ $store.state.Search.searchText.musicname }} </div>
          </div>
        </div>
        <div class="song-artist">{{ $store.state.Search.searchText.song }}</div>
        <div class="song-album">无</div>
        <div class="song-duration">{{ item.time }}</div>

      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MusicSearch',
  data () {
    return {
      searchKey: this.$store.state.Search.searchText.musicname,
      songList: [
        {
          id: 1,
          name: '世界第一公主殿下',
          singer: '初音未来',
          time: '3:45',
          cover: 'https://picsum.photos/200/200?random=10'
        },
        {
          id: 2,
          name: '千本樱',
          singer: '初音未来',
          time: '4:12',
          cover: 'https://picsum.photos/200/200?random=11'
        },
        {
          id: 3,
          name: '深海少女',
          singer: '初音未来',
          time: '3:58',
          cover: 'https://picsum.photos/200/200?random=12'
        }
      ]
    }
  },
  methods: {
    goBack () {
      this.$router.push('/SearchMusicPage')
    }

  }
}
</script>

<style lang="less" scoped>
/* 全局重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

/* 全屏适配所有手机 */
.music-app {
  font-family: "PingFang SC", "MiSans", "Microsoft YaHei", sans-serif;
  background: #150c36;
  color: #fff;
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden;
}

/* 状态栏 */
.status-bar {
  height: env(safe-area-inset-top, 28px);
  background: #1a103f;
}

/* 顶部导航 */
.app-header {
  background: linear-gradient(90deg, #2d1b6e, #46299e);
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 10;
}

.back-btn {
  font-size: 20px;
  color: #e2adff;
}

.search-input {
  flex: 1;
  height: 36px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.15);
  border: none;
  outline: none;
  padding: 0 14px;
  color: #fff;
  font-size: 14px;
}

/* ========== 核心：搜索结果左对齐 ========== */
.result-title {
  padding: 16px;
  font-size: 16px;
  color: #f0e6ff;
  text-align: left; /* 强制左对齐 */
}

.keyword {
  color: #e2adff;
  font-weight: bold;
}

/* ========== 歌曲列表整体左对齐 ========== */
.song-list {
  width: 100%;
  background: #1a103f;
  border-radius: 0; /* 手机端不要圆角留白 */
  overflow: hidden;
}

.list-header {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr 0.8fr 0.5fr;
  padding: 12px 16px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  text-align: left;
}

.song-item {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr 0.8fr 0.5fr;
  padding: 14px 16px;
  align-items: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  transition: 0.2s;
  text-align: left;
}

.song-item:active {
  background: rgba(255, 255, 255, 0.05);
}

.song-title {
  font-size: 15px;
  color: #fff;
}

.song-artist,
.song-album,
.song-duration {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
}

</style>
