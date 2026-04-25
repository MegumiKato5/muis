export default {

  namespaced: true,

  state: {
    searchText: []

  },
  mutations: {
    SET_STATE (state, { key, value }) {
      state[key] = value
    }
  }

}
