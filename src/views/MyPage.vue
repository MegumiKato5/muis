<template>
  <div class="my">

    <header class="header">
      <div class="header-left">我的</div>
      <div class="header-right">
        <span>📨</span>
        <span>⚙</span>
      </div>
    </header>

    <section class="profile">
      <div class="profile-avatar">
        <div class="MainPage_profilePicture"></div>
      </div>
      <div class="profile-info">
        <div class="profile-name">{{ $store.state.user.username }}</div>
        <div class="profile-level">测试</div>
        <div class="profile-stats">
          <span>测试</span>
          <span>测试</span>
        </div>
      </div>
    </section>

    <section class="features">

      <div class="feature-item" v-for="item in My_features" :key="item.id" >
        <span class="icon">{{ item.img }}</span>
       <router-link to="/Likedplaylist" class="back"> <span>{{ item.title }}</span></router-link>
        <span>{{ item.numb }}</span>
      </div>
    </section>

    <section class="recent-play">
      <div class="recent-title">最近播放</div>
      <div class="recent-list">
        <div class="recent-card">
          <img :src="require('@/assets/Background/BCA011AC66CAED59B5434C8F83B4B330.jpg')" alt="封面" />
          <span>测试</span>
        </div>
        <div class="recent-card">
          <img :src=" require('@/assets/Background/BCA011AC66CAED59B5434C8F83B4B330.jpg')" alt="封面" />
          <span>测试</span>
        </div>
        <div class="recent-card">
          <img :src="require('@/assets/Background/BCA011AC66CAED59B5434C8F83B4B330.jpg')" alt="封面" />
          <span>测试</span>
        </div>
      </div>
    </section>

    <section class="playlist">
      <div class="playlist-header">
        <span>自建歌单 {{ Create_a_new_single.length }}</span>
        <span>收藏歌单</span>
        <div class="playlist-add" @click="New_Playlist_Opened">+</div>
      </div>
      <div class="playlist-list">
        <div class="playlist-item" v-for="(item, index) in Create_a_new_single" :key="index">
          <img :src="require('@/assets/Background/BCA011AC66CAED59B5434C8F83B4B330.jpg')" alt="封面" />
          <div class="playlist-info">
            <div class="playlist-name">{{item.name }}</div>
          </div>
        </div>

        <div class="empty-tip" v-if="Create_a_new_single.length === 0">
          暂无自建歌单，点击"+"创建吧～
        </div>
      </div>
    </section>

    <!-- 新建歌单弹窗 已集成到页面 -->
    <div class="modal-mask" v-show="showPlaylistModal" @click.self="closePlaylistModal">
      <div class="modal-container">
        <div class="modal-title">新建歌单</div>
        <div class="modal-body">
          <input type="text" v-model="playlistName" placeholder="请输入歌单名称" class="modal-input" />
        </div>
        <div class="modal-footer">
          <button class="modal-btn cancel" @click="closePlaylistModal">取消</button>
          <button class="modal-btn confirm" @click="createPlaylist">确定</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import axios from 'axios'
export default {
  name: 'MyPage',
  data () {
    return {
      My_features: [
        { id: 0, img: '♥', title: '收藏', numb: '668' },
        { id: 1, img: '📁', title: '本地', numb: '668' },
        { id: 2, img: '🎧', title: '有声', numb: '668' },
        { id: 3, img: '🛒', title: '已购', numb: '668' }
      ],
      Create_a_new_single: [],
      // 弹窗相关
      showPlaylistModal: false,
      playlistName: ''
    }
  },
  methods: {
    New_Playlist_Opened () {
      this.showPlaylistModal = true
    },
    closePlaylistModal () {
      this.showPlaylistModal = false
    },
    confirmCreatePlaylist () {
      this.closePlaylistModal()
    },
    async createPlaylist () {
      if (!this.playlistName) {
        console.log(1)
        return
      }

      try {
        // 接收 axios 返回的响应结果
        const response = await axios.post(
          'http://localhost:3000/api/newlist',
          {
            title: this.playlistName
          }
        )
        const res = response.data
        console.log(res)
        if (res.code === 400) {
          this.playlistName = ''
          return
        }
        this.Create_a_new_single.push({
          name: this.playlistName
        })

        // 关闭弹窗 + 清空输入框
        this.closePlaylistModal()
        this.playlistName = ''
      } catch (error) {
        console.error('请求失败详情：', error)
      }
    }
  }
}
</script>

<style lang="less" scoped>
.my {
  width: 100%;
  height: 100%;
}

.my .top {
  width: 100%;
  display: flex;
  margin-left: 1vh;
  margin-top: 1vh;
}

.my .top .title {
  width: 32px;
  border-bottom: 2px solid black;
}

.my .body {
  margin-top: 10vh;
  width: 95%;
  height: 20%;
  background-color: red;
  margin-left: 1vh;
  border-radius: 10px;
  background-color: transparent;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.profile {
  display: flex;
  align-items: center;
  padding: 1.5rem;
  background-color: #fff;
  margin-top: 0.5rem;
}

.profile-avatar img {
  width: 4rem;
  height: 4rem;
  border-radius: 50%;
  margin-right: 1rem;
}

.profile-info {
  display: flex;
  flex-direction: column;
}

.profile-name {
  font-size: 1.2rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 0.5rem;
}

.profile-level {
  font-size: 1rem;
  color: #ff6700;
  margin-bottom: 0.5rem;
}

.profile-stats {
  display: flex;
  gap: 1rem;
  color: #999;
}

.MainPage_profilePicture {
  width: 6.4vw;
  height: 6.4vw;
  margin-right: 2.667vw;
  background-image: url('../assets/Background/88F19096F33BDA8BC9D36DECF9BE88AA.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 50%;
  flex-shrink: 0;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  background-color: #fff;
  border-bottom: 1px solid #eee;
}

.header-left {
  font-size: 1.2rem;
  font-weight: bold;
  color: #333;
}

.header-right {
  display: flex;
  gap: 1.2rem;
  color: #999;
}

.features {
  display: flex;
  justify-content: space-around;
  padding: 1.5rem 0;
  background-color: #fff;
  margin-top: 0.5rem;
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.feature-item .icon {
  font-size: 1.5rem;
  color: #ff6700;
}

.feature-item span:last-child {
  font-size: 0.9rem;
  color: #999;
}

.recent-play {
  background-color: #fff;
  margin-top: 0.5rem;
}

.recent-title {
  padding: 1rem 1.5rem;
  font-size: 1.1rem;
  color: #666;
  border-bottom: 1px solid #eee;
}

.recent-list {
  display: flex;
  overflow-x: auto;
  padding: 1rem;
  gap: 1rem;
}

.recent-list::-webkit-scrollbar {
  display: none;
}

.recent-card {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.recent-card img {
  width: 6rem;
  height: 6rem;
  border-radius: 8px;
  margin-bottom: 0.5rem;
}

.recent-card span {
  font-size: 0.9rem;
  color: #666;
}

.playlist {
  background-color: #fff;
  margin-top: 0.5rem;
}

.playlist-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #eee;
}

.playlist-header span:first-child {
  font-size: 1.1rem;
  font-weight: bold;
  color: #333;
}

.playlist-header span:last-child {
  color: #999;
}

.playlist-add {
  width: 2rem;
  height: 2rem;
  background-color: #f5f5f5;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.2rem;
  color: #999;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.playlist-add:hover {
  background-color: #eee;
}

.playlist-list {
  padding: 1rem;
}

.playlist-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.playlist-item img {
  width: 4rem;
  height: 4rem;
  border-radius: 8px;
  object-fit: cover;
}

.playlist-info {
  display: flex;
  flex-direction: column;
}

.playlist-name {
  font-size: 1.1rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 0.5rem;
}

.empty-tip {
  text-align: center;
  padding: 2rem 0;
  color: #999;
  font-size: 0.9rem;
}

/* 新建歌单弹窗样式 */
.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.modal-container {
  width: 80%;
  max-width: 320px;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
}

.modal-title {
  padding: 16px;
  text-align: center;
  font-size: 16px;
  font-weight: bold;
  border-bottom: 1px solid #eee;
}

.modal-body {
  padding: 20px;
}

.modal-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  outline: none;
  font-size: 14px;
}

.modal-footer {
  display: flex;
  border-top: 1px solid #eee;
}

.modal-btn {
  flex: 1;
  padding: 12px 0;
  border: none;
  background: #fff;
  font-size: 15px;
  cursor: pointer;
}

.modal-btn.cancel {
  color: #666;
  border-right: 1px solid #eee;
}

.modal-btn.confirm {
  color: #ff6700;
  font-weight: bold;
}
</style>
