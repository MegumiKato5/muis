<template>
  <!-- 播放器页面最外层容器，设置背景色和最小高度占满屏幕 -->
  <div style="background: #f5f5f5; min-height: 100vh;">
    <!-- 顶部导航栏：返回 + 标题 + 更多 -->
    <header>
      <!-- 返回按钮 -->
      <div class="nav-btn" id="backBtn" @click="goBack">
        <img :src="require('@/assets/log/exit.png')" alt="返回" class="icon">
      </div>
      <!-- 页面标题：从 vuex 获取当前播放的歌单名 -->
      <h1 class="page-title">正在播放{{ $store.state.player.SongListPageDate.Playlist.name }}</h1>
      <!-- 更多按钮 -->
      <button class="nav-btn two" id="moreBtn">
        <span>...</span>
      </button>
    </header>

    <!-- 播放器主内容区 -->
    <div class="SongListPage_play_main">
      <!-- 专辑封面容器（带阴影效果） -->
      <div class="album-container">
        <div class="album-shadow"></div>
        <div class="album-cover">
          <img :src="require('@/assets/Background/91BED4A42BDE3EC19CC95F1633322AE9.jpg')" alt="专辑封面">
        </div>
      </div>

      <!-- 歌曲标题：从 vuex 获取歌名 -->
      <div class="song-info">
        <h2 class="song-title">{{ $store.state.player.SongListPageDate.Playlist.name }}</h2>
      </div>

      <!-- 进度条区域：当前时间、总时间、进度条 -->
      <div class="progress-container">
        <div class="time-display">
          <!-- 当前播放时间 -->
          <span id="currentTime">{{ currentTimeStr }}</span>
          <!-- 歌曲总时长 -->
          <span id="totalTime">{{ totalTimeStr }}</span>
        </div>
        <!-- 进度条背景条，点击可跳转播放进度 -->
        <div class="progress-bar" @click="setProgress" ref="jdt">
          <!-- 进度条已播放部分，宽度动态绑定 -->
          <div class="progress-fill" ref="jd" :style="{ width: progress + '%' }">
            <!-- 进度条小圆点 -->
            <div class="progress-thumb"></div>
          </div>
        </div>
      </div>

      <!-- 播放控制按钮区：上一首、播放/暂停、下一首 -->
      <div class="controls">
        <!-- 上一首 -->
        <button class="control-btn skip-btn" id="prevBtn">
          <img :src="require('@/assets/log/The_previous_song.png')" alt="上一首" class="icon" @click="PreviousSong">
        </button>

        <!-- 播放/暂停按钮：根据 vuex 播放状态切换图标 -->
        <button class="control-btn play-btn" id="playBtn">
          <img
            :src="$store.state.player.SongListPageDate.PlaybackControls === 0
              ? require('@/assets/log/pause.png')  // 播放中 → 显示暂停图标
              : require('@/assets/log/play.png')"
            alt="播放/暂停"
            class="icon"
            @click="togglePlay"
          >
        </button>

        <!-- 下一首 -->
        <button class="control-btn skip-btn" id="nextBtn">
          <img :src="require('@/assets/log/The_next_one.png')" alt="下一首" class="icon" @click="NextSong">
        </button>

        <!-- audio 音频标签：
          1. timeupdate：播放时实时触发（更新进度条）
          2. ended：播放完毕触发
        -->
        <audio ref="audio" type="audio/mpeg" @ended="onPlayEnd" @timeupdate="onTimeUpdate"></audio>
      </div>

      <!-- 底部额外功能按钮：点赞、评论、更多 -->
      <div class="extra-controls">
        <button class="extra-btn" id="shuffleBtn" @click="dz">
          <img :src="require('@/assets/log/not_love.png')" alt="点赞" class="icon">
        </button>
        <button class="extra-btn" id="repeatBtn" @click="test">
          <img :src="require('@/assets/log/Community_not_selected.png')" alt="评论" class="icon">
        </button>
        <button class="extra-btn" id="listBtn">
          <img :src="require('@/assets/log/more.png')" alt="更多" class="icon">
        </button>
      </div>
    </div>
  </div>
</template>
<script>
import axios from 'axios'
import { mapState } from 'vuex'
export default {
  data () {
    return {
      Musical: 0, // 备用字段
      dtm: '00', // 备用分钟
      dtf: '00', // 备用秒数
      currentTimeStr: '00:00', // 当前播放时间（格式化后）
      totalTimeStr: '00:00', // 歌曲总时长（格式化后）
      progress: 0, // 进度条百分比 0~100
      musicData: { url: '' }, // 音乐信息对象
      cachedMusicUrl: null, // 缓存歌曲地址（避免重复请求接口）
      currentSongName: null // 缓存当前歌曲名（判断是否换歌）
    }
  },
  computed: {
    ...mapState('player', {
      triggerPlayerFunc: (state) => {
        return state.SongListPageDate.triggerPlayerFunc
      }
    })
  },
  watch: {

    async triggerPlayerFunc (newVal) {
      if (newVal === '') return
      if (newVal === 'togglePlay') {
        await this.togglePlay()

        this.$store.commit('player/SET_STATE', { key: 'triggerPlayerFunc', value: '' })
      }
    }

  },
  methods: {
    // ==============================
    // 播放 / 暂停 总控制函数
    // ==============================
    async togglePlay () {
      const audio = this.$refs.audio // 获取 audio DOM
      const songName = this.$store.state.player.SongListPageDate.Playlist.name // 当前歌名
      // const playStatus = this.$store.state.SongListPageDate.PlaybackControls; // 播放状态

      // 1. 如果正在播放 → 点击 = 暂停
      if (!audio.paused) {
        audio.pause()
        this.$store.commit('player/SET_STATE', { key: 'PlaybackControls', value: 0 }) // 更新 vuex 为暂停
        console.log(this.$store.state.player.SongListPageDate.PlaybackControls)
        return
      }

      // 2. 只有是同一首歌才继续播放，切歌不进这里
      if (audio.paused && audio.src && this.currentSongName === this.$store.state.player.SongListPageDate.Playlist.name) {
        await audio.play().catch(() => {})
        this.$store.commit('player/SET_STATE', { key: 'PlaybackControls', value: 1 }) // 更新 vuex 为播放

        return
      }
      if (this.currentSongName !== this.$store.state.player.SongListPageDate.Playlist.name) {
        console.log(1)
        this.cachedMusicUrl = ''
      }
      // 3. 如果是同一首歌（已有缓存）→ 不重新请求接口
      if (this.cachedMusicUrl && this.currentSongName === this.$store.state.player.SongListPageDate.Playlist.name) {
        audio.src = this.cachedMusicUrl
        await audio.play().catch(() => {})
        this.$store.commit('player/SET_STATE', { key: 'PlaybackControls', value: 1 })
        this.getDuration() // 获取时长
        return
      }

      console.log('传给接口的歌名：', songName)
      // 4. 全新歌曲 → 请求接口获取播放地址
      try {
        const res = await axios.get('http://localhost:3000/api/music', {
          params: { musicname: songName }
        })
        const musicData = res.data.data

        if (!musicData || !musicData.src) return // 无地址则退出

        // 缓存地址和歌名，避免重复请求
        this.cachedMusicUrl = musicData.src
        this.currentSongName = songName

        this.$store.commit('player/SET_STATE', { key: 'triggerPlayerFunc', value: musicData.src })// 不要动这个，不知道为什么要传

        console.log(this.$store.state.player.SongListPageDate.triggerPlayerFunc)

        // 播放音乐
        audio.src = musicData.src
        await audio.play().catch(() => {})
        this.$store.commit('player/SET_STATE', { key: 'PlaybackControls', value: 1 })
        this.getDuration() // 获取总时长
      } catch (err) {
        console.log('请求失败', err)
      }
    },

    // ==============================
    // 获取歌曲总时长（延迟获取，确保音频加载完成）
    // ==============================
    getDuration () {
      setTimeout(() => {
        const audio = this.$refs.audio
        this.totalTimeStr = this.formatTime(audio.duration)
      }, 300)
    },

    // ==============================
    // 时间格式化工具：秒 → 00:00
    // ==============================
    formatTime (seconds) {
      if (isNaN(seconds)) return '00:00'
      const min = Math.floor(seconds / 60).toString().padStart(2, '0') // 分，补零
      const sec = Math.floor(seconds % 60).toString().padStart(2, '0') // 秒，补零
      return `${min}:${sec}`
    },

    // ==============================
    // 播放时实时更新：当前时间 + 进度条
    // ==============================
    onTimeUpdate () {
      const audio = this.$refs.audio
      this.currentTimeStr = this.formatTime(audio.currentTime) // 更新当前时间
      this.progress = (audio.currentTime / audio.duration) * 100 || 0 // 计算进度百分比
    },

    // ==============================
    // 点击进度条 → 跳转到对应时间
    // ==============================
    setProgress (e) {
      const audio = this.$refs.audio
      const jdt = this.$refs.jdt
      const clickX = e.offsetX // 点击位置相对于进度条的 X 坐标
      const width = jdt.offsetWidth // 进度条总宽度
      audio.currentTime = (clickX / width) * audio.duration // 计算跳转时间
    },

    // ==============================
    // 歌曲播放完毕
    // ==============================
    onPlayEnd () {
      this.$store.commit('player/SET_STATE', { key: 'PlaybackControls', value: 0 }) // 状态改为暂停
      this.progress = 0 // 进度条归零
      this.currentTimeStr = '00:00' // 当前时间归零
    },

    // ==============================
    // 上一首 和下一首
    // ==============================
    PreviousSong () {
      console.log()

      this.resetPlayer() // 重置播放器
      this.$store.commit('player/MusicNamePassesValue', 1) // 通知 vuex 切上一首
      this.$nextTick(() => this.togglePlay()) // DOM 更新后自动播放
      console.log(this.$store.state.player.SongListPageDate.Playlist.name)
    },

    // ==============================
    // 下一首
    // ==============================
    NextSong () {
      this.resetPlayer()
      this.$store.commit('player/MusicNamePassesValue', 2)
      this.$nextTick(() => this.togglePlay())
      console.log('本地记录的歌名：', this.currentSongName)
      console.log('Vuex 里的新歌名：', this.$store.state.player.SongListPageDate.Playlist.name)
    },

    // ==============================
    // 切歌时重置播放器状态
    // ==============================
    resetPlayer () {
      const audio = this.$refs.audio

      audio.pause() // 暂停

      this.cachedMusicUrl = null // 清空缓存地址
      this.currentSongName = null // 清空缓存歌名
      this.progress = 0 // 进度条归零
      this.currentTimeStr = '00:00' // 时间归零
    },
    // 278缓存有没有被清空
    // ==============================
    // 返回上一页
    // ==============================
    goBack () {
      this.$router.push('./PlayPage')
    },

    dz () {},
    test () {}
  }
}
</script>

<style lang="less" scoped>
/* 全局样式初始化 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 全局图标统一大小 */
.icon {
  width: 30px !important;
  height: 30px !important;
  object-fit: contain;
  display: block;
}

/* 播放器主体布局：垂直居中 */
.SongListPage_play_main {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
  flex-grow: 1;
  margin-top: 20px;
}

/* 顶部导航栏样式 */
header {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.two {
  margin-left: auto;
}

.nav-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: transparent;
  border: none;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.page-title {
  font-size: 18px;
  font-weight: 500;
  margin: 0 auto;
  text-align: center;
}

/* 专辑封面圆形旋转动画 */
.album-container {
  position: relative;
  width: 280px;
  height: 280px;
  margin-bottom: 30px;
}

.album-shadow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, rgba(16, 185, 129, 0.1) 70%);
  border-radius: 50%;
  filter: blur(20px);
}

.album-cover {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid rgba(255, 255, 255, 0.1);
}

.album-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: rotate 20s linear infinite;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* 进度条样式 */
.progress-container {
  width: 90%;
  margin-bottom: 10px;
}

.time-display {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #333;
  margin-bottom: 5px;
}

.progress-bar {
  width: 100%;
  height: 4px;
  background-color: #ddd;
  border-radius: 2px;
  position: relative;
  cursor: pointer;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #3B82F6 0%, #10B981 100%);
  border-radius: 2px;
  position: relative;
  transition: width 0.1s linear;
}

.progress-thumb {
  position: absolute;
  width: 12px;
  height: 12px;
  background: #3B82F6;
  border-radius: 50%;
  right: -6px;
  top: 50%;
  transform: translateY(-50%);
}

/* 播放按钮区域 */
.controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 300px;
  margin-top: 30px;
}

.control-btn {
  background: transparent;
  border: none;
  cursor: pointer;
}

.skip-btn {
  width: 50px;
  height: 50px;
}

.play-btn {
  width: 70px;
  height: 70px;
  border-radius: 50%;
}

/* 底部功能按钮 */
.extra-controls {
  display: flex;
  justify-content: space-around;
  align-items: center;
  width: 100%;
  max-width: 200px;
  margin-top: 40px;
}

.extra-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.song-title {
  margin: 0 auto;
  text-align: center;
}
</style>
