export default {
  // 开启命名空间（必须写）
  namespaced: true,
  state: {
    // 音乐播放相关数据
    SongListPageDate: {
      Playlist: {}, // 当前播放音乐对象
      PlaybackControls: 0, // 0暂停 1播放
      CurrentPlaylist: [], // 当前歌单列表
      triggerPlayerFunc: '' // 调用函数
    }
  },

  mutations: {
    SET_STATE (state, { key, value }) {
      state.SongListPageDate[key] = value
    },
    // 播放暂停控件

    // 播放暂停控件

    // 当前播放音乐对象
    MusicNamePassesValue (state, n) {
      const currentPlaylist = state.SongListPageDate.CurrentPlaylist
      const currentPlaySong = state.SongListPageDate.Playlist
      // n 是1 上一首 2下一首

      if (typeof n === 'number') {
        // 校验歌单列表和当前播放对象是否为空
        if (Object.keys(currentPlaySong).length === 0) {
          return
        }
        if (currentPlaylist.length === 0) {
          return
        }
        // 找当前歌曲下标 如果为1上一首 ，2下一首
        const currentIndex = currentPlaylist.findIndex(song => song.id === currentPlaySong.id)
        if (n === 1) {
          const nextIndex = (currentIndex - 1 + currentPlaylist.length) % currentPlaylist.length
          state.SongListPageDate.Playlist = currentPlaylist[nextIndex]
          if (nextIndex < 0) {

          }
        } else if (n === 2) {
          const nextIndex = (currentIndex + 1) % currentPlaylist.length
          state.SongListPageDate.Playlist = currentPlaylist[nextIndex]
        }

        // n 是对象初始化播放对象
      } else if (typeof n === 'object' && n !== null && n.id !== undefined) {
        state.SongListPageDate.Playlist = n

        // 异常
      } else {
        console.warn('错')
      }
    },
    // 当前播放音乐对象

    // 当前歌单列表
    CurrentPlaylist (state, a) {
      state.SongListPageDate.CurrentPlaylist = a
    }
    // 当前歌单列表

  },

  actions: {

  },

  getters: {

  }
}
