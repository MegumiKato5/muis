export default {
  // 开启命名空间（必须写）
  namespaced: true,

  state: {
    BottomNavbar: false, // fase隐藏 tr显示
    username: '', // 用户名
    nowtime: '',
    uersrid: ''// 用户id
  },

  mutations: {
    SET_STATE (state, { key, value }) {
      state[key] = value
    }
  },

  actions: {

  },

  getters: {

  }
}
