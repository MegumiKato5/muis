import CommunityView from '../views/CommunityView.vue'
import HomeView from '../views/HomeView.vue'
import Livetreaming from '../views/Live-streaming.vue'
import RadarView from '../views/RadarView.vue'
import LoginView from '../views/LogInView.vue'
import Likedplaylist from '../views/Likedplaylist.vue'
import PlayPage from '@/views/PlayPage.vue'
import SongListPage from '@/views/SongListPage.vue'
import SearchMusicPage from '@/views/SearchMusicPage.vue'
import MyPage from '@/views/MyPage.vue'
import SearchResults from '@/views/SearchResults.vue'
import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)
const router = new VueRouter({
  mode: 'hash',
  routes: [
    {
      path: '/',
      name: 'LoginView',
      component: LoginView
    },
    {
      path: '/CommunityView',
      name: 'CommunityView',
      component: CommunityView
    },
    {
      path: '/HomeView',
      name: 'HomeView ',
      component: HomeView
    },
    {
      path: '/Livetreaming',
      name: 'Livetreaming',
      component: Livetreaming
    },
    {
      path: '/RadarView',
      name: 'RadarView',
      component: RadarView
    },
    {
      path: '/PlayPage',
      name: 'PlayPage',
      component: PlayPage
    },
    {
      path: '/SongListPage',
      name: 'SongListPage',
      component: SongListPage
    }, {
      path: '/SearchMusicPage',
      name: 'SearchMusicPage',
      component: SearchMusicPage
    },
    {
      path: '/MyPage',
      name: 'MyPage',
      component: MyPage
    },
    {
      path: '/Likedplaylist',
      name: 'Likedplaylist',
      component: Likedplaylist
    },
    {
      path: '/SearchResults',
      name: 'SearchResults',
      component: SearchResults

    }

  ]
})
export default router
