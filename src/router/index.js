import { createRouter, createWebHistory } from 'vue-router'
import AuthGuard from './auth-guard'
import HomeView from '../views/HomeView.vue'
import AdListView from '../views/Ads/AdListView.vue'
import AdView from '../views/Ads/AdView.vue'
import NewAdView from '../views/Ads/NewAdView.vue'
import LoginView from '../views/Auth/LoginView.vue'
import RegistrationView from '../views/Auth/RegistrationView.vue'
import OrdersView from '../views/User/OrdersView.vue'




const routes = [
  {
    path: '/',
    props: true,
    name: 'home',
    component: HomeView
  },
  {
    path: "/ad/:id",
    props: true,
    name: "ad",
    component: AdView
  },
  {
    path: "/list",
    props: true,
    name: "list",
    component: AdListView,
    beforeEnter: AuthGuard
  },
  {
    path: "/new",
    props: true,
    name: "newAd",
    component: NewAdView,
    beforeEnter: AuthGuard
  },
  {
    path: "/login",
    props: true,
    name: "login",
    component: LoginView
  },
  {
    path: "/registration",
    props: true,
    name: "reg",
    component: RegistrationView
  },
  {
    path: "/orders",
    props: true,
    name: "orders",
    component: OrdersView,
    beforeEnter: AuthGuard
  }
]



const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})



export default router