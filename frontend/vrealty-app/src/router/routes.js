import MainLayout from 'layouts/MainLayout.vue'
import UserLayout from 'layouts/UserLayout.vue'
import AdminLayout from 'layouts/AdminLayout.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },
      { path: 'obilasci', component: () => import('pages/PopisObilazakaPage.vue') },
      { path: 'registracija', component: () => import('pages/RegistracijaPage.vue') },
      { path: 'login', component: () => import('pages/LoginPage.vue') }
    ]
  },
  {
    path: '/user',
    component: UserLayout,
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },
      { path: 'novi-obilasci', component: () => import('pages/NoviObilasciPage.vue') },
      { path: 'popis', component: () => import('pages/PopisObilazakaPage.vue') },
      { path: 'pretrazivanje', component: () => import('pages/PretrazivanjePage.vue') }
    ]
  },
  {
    path: '/admin',
    component: AdminLayout,
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },
      { path: 'unos', component: () => import('pages/UnosNovogObilaskaPage.vue') },
      { path: 'popis', component: () => import('pages/PopisObilazakaPage.vue') },
      { path: 'prodani-obilasci', component: () => import('pages/ProdaniObilasciPage.vue') }
    ]
  },
  { path: '/:catchAll(.*)*', component: () => import('pages/ErrorNotFound.vue') }
]

export default routes