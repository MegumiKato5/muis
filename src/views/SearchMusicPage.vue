<template>
  <div class="search-music-page">
    <!-- 顶部吸顶搜索栏：新增返回按钮 -->
    <header class="search-header">
      <div class="search-input-wrap">
        <!-- 返回上一页按钮 -->
        <i class="icon-back" @click="goBack">←</i>
        <input
          v-model="searchText"
          @input="search"
          class="search-input"
          type="text"
          placeholder="搜索歌曲、歌手、专辑"
        />

        <i
          v-show="searchText"
          class="icon-clear"
          @click="clearSearch"
        >×</i>
      </div>
    </header>

    <!-- 主体内容区 -->
    <main class="search-content">

      <!-- 输入框有值 → 显示静态歌曲 -->
      <div v-show="searchText" class="song-result-list" v-for="item in hotKeywords" :key="item.id">

        <div class="song-item" @click="tv(item)">
          <div class="song-info">
            <div class="song-name">{{ item.musicname }}</div>
            <div class="singer">{{item. song }}</div>
          </div>
        </div>
      </div>

      <!-- 输入框为空 → 显示历史 + 热门 -->
      <div v-show="!searchText" class="search-default">
        <!-- 搜索历史 -->
        <div class="history-section" v-if="searchHistory.length">
          <div class="section-title">
            <span>搜索历史</span>
            <span class="clear-history" @click="clearHistory">清空</span>
          </div>
          <div class="history-tags">
            <span
              v-for="(item, index) in searchHistory"
              :key="index"
              class="history-tag"
            >
              {{ item }}
            </span>
          </div>
        </div>

        <!-- 热门搜索 -->
        <div class="hot-section">
          <div class="section-title">热门搜索</div>
          <div class="hot-tags">
            <span
              v-for="(item, index) in hotKeywords"
              :key="index"
              class="hot-tag"
              @click="searchByHot(item)"
            >
              {{ item }}
            </span>
          </div>
        </div>
      </div>

    </main>
  </div>
</template>
<script>
import axios from 'axios'
import _ from 'lodash'

export default {
  name: 'SearchMusicPage',
  data () {
    return {
      searchText: '',
      suggestions: [],
      searchHistory: [],
      hotKeywords: ['原神', '迷你世界'],
      SearchResults: null
    }
  },
  methods: {
    // 返回
    goBack () {
      this.$router.push('/HomeView')
    },

    // 防抖搜索500ms 防抖
    search: _.debounce(async function () {
      console.log('防抖搜索：', this.searchText)

      if (!this.searchText) return

      try {
        const res = await axios.get('http://localhost:3000/api/search', {
          params: { searchText: this.searchText }
        })

        if (res.data) {
          this.hotKeywords = res.data
          console.log('搜索结果：', this.hotKeywords)
        }
      } catch (err) {
        console.log('请求错误', err)
      }
    }, 500),

    // 清空输入
    clearSearch () {
      this.searchText = ''
      this.hotKeywords = []
    },

    // 清空历史
    clearHistory () {
      this.searchHistory = []
      localStorage.removeItem('musicSearchHistory')
    },

    // 热门搜索点击
    searchByHot (item) {
      this.searchText = item
      this.search() // 手动调用防抖搜索
    },

    // 联想建议（预留）
    getSuggestions () {},

    tv (item) {
      this.$store.commit('Search/SET_STATE', { key: 'searchText', value: item })
      console.log(this.$store.state.Search.searchText)
      console.log(this.$store.state.Search.searchText.musicname)
      this.$router.push('/SearchResults')
    }
  }
}
</script>

<style lang="less" scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
.search-music-page {
  width: 100vw;
  min-height: 100vh;
  background-color: #f5f5f5;
  font-size: 3.733vw;
}
.search-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 13.333vw;
  padding: 2.133vw 2.667vw;
  background-color: #fff;
  border-bottom: 1px solid #eee;
  z-index: 100;
}
.search-input-wrap {
  position: relative;
  width: 100%;
  height: 100%;
}
.icon-back {
  position: absolute;
  left: 2.667vw;
  top: 50%;
  transform: translateY(-50%);
  font-size: 4.8vw;
  color: #333;
  cursor: pointer;
  width: 6.4vw;
  height: 6.4vw;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}
.search-input {
  width: 80%;
  height: 100%;
  padding: 0 8vw 0 10.667vw;
  border: none;
  border-radius: 6.667vw;
  background-color: #f0f0f0;
  font-size: 3.733vw;
  outline: none;
}
.icon-clear {
  position: absolute;
  right: 2.667vw;
  top: 50%;
  transform: translateY(-50%);
  font-size: 4.267vw;
  color: #999;
  cursor: pointer;
  z-index: 1;
}
.search-content {
  padding: 14.667vw 2.667vw 2.667vw;
}
.song-result-list {
  background: #fff;
  border-radius: 2.667vw;
  overflow: hidden;
}
.song-item {
  padding: 3.2vw;
  border-bottom: 1px solid #f5f5f5;
}
.song-item:last-child {
  border-bottom: none;
}
.song-name {
  font-size: 3.8vw;
  color: #333;
  margin-bottom: 1vw;
}
.singer {
  font-size: 3.2vw;
  color: #999;
}
.search-default {
  padding-top: 2.667vw;
}
.section-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3.2vw;
  font-size: 4.267vw;
  font-weight: 600;
  color: #333;
}
.clear-history {
  font-size: 3.2vw;
  color: #999;
  cursor: pointer;
}
.history-tags, .hot-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 2.667vw;
  margin-bottom: 5.333vw;
}
.history-tag, .hot-tag {
  padding: 2.133vw 4.267vw;
  border-radius: 4.267vw;
  font-size: 3.733vw;
  background-color: #fff;
  color: #666;
  cursor: pointer;
}
.hot-tag {
  color: #e63946;
}
</style>
