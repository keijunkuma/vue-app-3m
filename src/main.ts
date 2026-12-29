import { createApp } from 'vue'
import './style.css'
import App from './App.vue'


import { createMemoryHistory, createRouter } from 'vue-router'

import TopPage from './TopPage.vue'
import PostPage from './PostPage.vue'
import PostIdPage from './PostIdPage.vue'
import UserPage from './UserPage.vue'
import PhotoPage from './PhotoPage.vue'
const routes = [
  { path: '/', component: TopPage },
  { path: '/PostPage', component: PostPage },
  { path: '/PostPage/:id', component: PostIdPage },
  { path: '/UserPage', component: UserPage },
  { path: '/PhotoPage', component: PhotoPage },
]

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

createApp(App).use(router).mount('#app')