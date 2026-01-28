import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../components/Login.vue')
  },
  {
    path: '/calculator',
    redirect: '/calculator/24k'
  },
  {
    path: '/calculator/24k',
    name: 'Calculator24k',
    component: () => import('../components/Calculator24k.vue'),
    beforeEnter: (to, from, next) => {
      if (localStorage.getItem('isLoggedIn') === 'true') {
        next()
      } else {
        next('/login')
      }
    }
  },
  {
    path: '/calculator/22k',
    name: 'Calculator22k',
    component: () => import('../components/Calculator22k.vue'),
    beforeEnter: (to, from, next) => {
      if (localStorage.getItem('isLoggedIn') === 'true') {
        next()
      } else {
        next('/login')
      }
    }
  },
  {
    path: '/calculator/21k',
    name: 'Calculator21k',
    component: () => import('../components/Calculator21k.vue'),
    beforeEnter: (to, from, next) => {
      if (localStorage.getItem('isLoggedIn') === 'true') {
        next()
      } else {
        next('/login')
      }
    }
  },
  {
    path: '/calculator/18k',
    name: 'Calculator18k',
    component: () => import('../components/Calculator18k.vue'),
    beforeEnter: (to, from, next) => {
      if (localStorage.getItem('isLoggedIn') === 'true') {
        next()
      } else {
        next('/login')
      }
    }
  },
  {
    path: '/calculator/14k',
    name: 'Calculator14k',
    component: () => import('../components/Calculator14k.vue'),
    beforeEnter: (to, from, next) => {
      if (localStorage.getItem('isLoggedIn') === 'true') {
        next()
      } else {
        next('/login')
      }
    }
  },

]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
