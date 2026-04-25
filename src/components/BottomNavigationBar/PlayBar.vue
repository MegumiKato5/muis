<template>
  <div class="Music_section">
<img :src=" require('@/assets/Background/91BED4A42BDE3EC19CC95F1633322AE9.jpg')" class="music_img" alt="" >
<span class="qq_name">{{ $store.state.player.SongListPageDate.Playlist.name || '无' }}</span>
<img @click="tv"
    :src="$store.state.player.SongListPageDate.PlaybackControls === 0
    ? require('@/assets/log/pause.png')
    : require('@/assets/log/play.png')" ref="PlaybackControls"
  class="play"
  alt="播放/暂停图标"
>
</div>
</template>

<script>
export default {
  props: {
    dqsz: {
      type: Number, // 类型为数组
      required: false,
      default: 0
    },
    Musical_condition: {
      type: Number, // 类型为数组
      required: false,
      default: 0
    }

  },
  data () {
    return {
      Musical: 0
    }
  },
  methods: {

    tv () {
    // 获取状态
      const status = this.$store.state.player.SongListPageDate.PlaybackControls

      if (status === 0) {
      // 0 = 暂停 → 点击后播放
        this.$store.commit('player/SET_STATE', { key: 'PlaybackControls', value: 1 })

        this.$store.commit('player/SET_STATE', { key: 'triggerPlayerFunc', value: 'togglePlay' })
        const hs = this.$store.state.$store.state.player.SongListPageDate.triggerPlayerFunc
      } else if (status === 1) {
      // 1 = 播放 → 点击后暂停
        this.$store.commit('player/SET_STATE', { key: 'triggerPlayerFunc', value: 'togglePlay' })
        this.$store.commit('player/SET_STATE', { key: 'PlaybackControls', value: 0 })
      }
    }
  }
}
</script>

<style scoped>

.Music_section{
    width: 100%;
    height: 50px;
  display: flex;

}
.music_img{
 width: 9vw;
    height: 9vw;
    margin-top: 1.27vw;
    border-radius: 0.67vw;
    margin-left: 8.33vw;
  }

.qq_name{
 margin-top: 15px;
 margin-left: 20px;
}
.play{
    width: 30px;
    height: 30px;
    margin-top: 1.93vw;
margin-left: 250px;
}

</style>
