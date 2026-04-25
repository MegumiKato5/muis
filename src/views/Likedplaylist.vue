<template>

<div class="my-Favorite_page">

 <div class="header">
        <div class="back">
             <img class="Song_list_exit" :src="require('@/assets/log/exit.png')" alt="">
        </div>
        <div class="title">我的收藏</div>
        <div class="share"></div>
        <div class="more"></div>
    </div>

<ul class="tabs">
    <li class="tab" v-for="item in tab" :key="item.id">{{ item.name }}</li>
</ul>

 <div>
    <div class="play-all">
        <div class="play-icon"></div>
        <div class="text">全部播放(480)</div>
    </div>

   <div class="song-list">
       <div class="song-item" v-for="item in music" :key="item.id">
            <div class="index">{{ item.id }}</div>
            <div class="info">
             <div class="name">{{ item.musicname }}</div>
<div class="artist">{{ item.song }}</div>
            </div>
            <div class="add"></div>
        </div>
   </div>
 </div>

</div>
</template>

<script>
import { getMyFavoriteSongs } from '@/utils/favorite'

export default {
  name: 'Likedplaylist',
  data () {
    return {
      tab: [
        { id: 0, name: '歌曲' },
        { id: 1, name: '专辑' },
        { id: 2, name: '歌单' },
        { id: 3, name: '有声节目' }
      ],
      music: []
    }
  },
  async created () {
    const user = this.$store.state.user.uersrid

    // ✅ 只调用这个，不传任何东西！
    const favoriteList = await getMyFavoriteSongs(user)

    console.log('收藏列表：', favoriteList)

    // ✅ 赋值，页面立刻显示
    this.music = favoriteList
  },
  methods: {}
}
</script>

<style lang="less" scoped>
    .my-Favorite_page{
      margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
    }
    .my-Favorite_page  .header {

    background-color: #333;
    color: #fff;
    padding: 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
        }
        .my-Favorite_page  .Song_list_exit{
          position: fixed;
    top: 1.5vh;
    left: 1vh;
    right: 0;
    z-index: 101;
        }
       .my-Favorite_page .header .back {
            width: 20px;
            height: 20px;
            z-index: 101;
            background-size: contain;
        }
       .my-Favorite_page .header .title {
            font-size: 18px;
        }
       .my-Favorite_page .header .share {
            width: 20px;
            height: 20px;
            background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23fff'%3E%3Cpath d='M18 16v-5c0-1.1-.9-2-2-2H8v10h8v-3l4 3v-4c0-.55-.45-1-1-1zm-1-9c0-.55-.45-1-1-1H6c-.55 0-1 .45-1 1v13c0 .55.45 1 1 1h9c.55 0 1-.45 1-1V8zm-3 9H8v-2h6v2zm0-4H8V9h6v3zm0-4H8V5h6v3z'/%3E%3C/svg%3E") no-repeat center;
            background-size: contain;
        }
       .my-Favorite_page .header .more {
            width: 20px;
            height: 20px;
            background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23fff'%3E%3Cpath d='M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z'/%3E%3C/svg%3E") no-repeat center;
            background-size: contain;
        }
        .Song_list_exit{
        position: fixed;
    top: 23px;
    left: 0;
    right: 0;
  width: 3vh;
  height: 3vh;
   vertical-align: middle;
   z-index: 51;
}
.tabs {
  display: flex;
  padding: 10px 0;
  background-color: #fff;
  border-bottom: 1px solid #eee;
  list-style: none;
  padding: 0;
  width: 100%;
  margin: 6vh 0 0 0;
}

.tab {
  flex: 1;
  text-align: center;
  padding: 5px 0;
  font-size: 16px;
  color: #666;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tabs > li:first-child {
  color: #333;
  font-weight: bold;
  border-bottom: 2px solid #333;
}
  .play-all {
            display: flex;
            align-items: center;
            padding: 10px 15px;
            background-color: #fff;
            border-bottom: 1px solid #eee;
        }
        .play-all .play-icon {
            width: 30px;
            height: 30px;
            background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 24 24' fill='%23333'%3E%3Cpath d='M8 5v14l11-7z'/%3E%3C/svg%3E") no-repeat center;
            background-size: contain;
            margin-right: 10px;
        }
        .play-all .text {
            font-size: 16px;
            color: #333;
        }
        .song-list {
            background-color: #fff;
        }
        .song-item {
            display: flex;
            align-items: center;
            padding: 10px 15px;
            border-bottom: 1px solid #eee;
        }
        .song-item .index {
            font-size: 16px;
            color: #999;
            margin-right: 15px;
        }
        .song-item .info {
            flex: 1;
        }
        .song-item .name {
            font-size: 16px;
            color: #333;
            margin-bottom: 5px;
        }
        .song-item .artist {
            font-size: 14px;
            color: #999;
        }
        .song-item .add {
            width: 20px;
            height: 20px;
            background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23999'%3E%3Cpath d='M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z'/%3E%3C/svg%3E") no-repeat center;
            background-size: contain;
        }
</style>
