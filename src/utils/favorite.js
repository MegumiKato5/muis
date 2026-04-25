import axios from 'axios'

// 封装：加载所有收藏状态
export async function loadAllFavoriteStatus (user, songList) {
  if (!user || !songList || songList.length === 0) {
    return
  }

  try {
    // 1. 请求后端
    const res = await axios.post('http://localhost:3000/api/getcollectSong', {
      userid: user
    })

    const favoriteList = res.data.favoriteList || []

    // 2. 自动设置 isLike
    songList.forEach(item => {
      const isCollected = favoriteList.some(i => i.music_id == item.id)
      item.isLike = isCollected
      console.log(favoriteList)
    })
    return favoriteList
  } catch (err) {
    console.error('加载收藏状态失败', err)
  }
}

export async function getMyFavoriteSongs (user) {
  if (!user) return []

  try {
    const res = await axios.post('http://localhost:3000/api/getcollectSong', {
      userid: user
    })
    return res.data.favoriteList || []
  } catch (err) {
    console.error('获取收藏失败', err)
    return []
  }
}
