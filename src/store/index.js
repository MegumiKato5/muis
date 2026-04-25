import Vue from 'vue'
import Vuex from 'vuex'
import user from './modules/user'
import player from './modules/player'
import Search from './modules/Search'

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    user,
    player,
    Search
  }
})
