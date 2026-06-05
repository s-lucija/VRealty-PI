<template>
  <q-layout view="hHh lpR fFf" class="bg-grey-9 text-grey-2">

    <q-header elevated class="bg-grey-10 text-grey-2">
      <q-toolbar class="relative-position">

        <q-toolbar-title 
          class="text-weight-bold text-h5 absolute-left q-ml-md flex items-center"
        >
          VRealty
        </q-toolbar-title>

        <div class="row items-center justify-center full-width q-gutter-md">
          <q-btn
            v-for="link in centerLinks"
            :key="link.name"
            flat
            dense
            color="grey-3"
            :icon="link.icon"
            :label="link.label"
            :to="link.to"
          />
        </div>

        <div class="row items-center q-gutter-sm absolute-right q-mr-md">
          <span class="q-mr-sm">{{ ime_korisnika }}</span>
          <q-btn
            flat
            dense
            color="grey-3"
            icon="logout"
            label="Odjavi se"
            @click="logout"
          />
        </div>

      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const token = JSON.parse(localStorage.getItem("token"))
const ime_korisnika = ref('')

const centerLinks = ref([
  {
    name: 'naslovnica',
    label: 'Naslovnica',
    icon: 'home',
    to: '/user'
  },
  {
    name: 'novi-obilasci',
    label: 'Novi obilasci',
    icon: 'new_releases',
    to: '/user/novi-obilasci'
  },
  {
    name: 'popis',
    label: 'Popis svih obilazaka',
    icon: 'view_list',
    to: '/user/popis'
  },
  {
    name: 'pretrazivanje',
    label: 'Pretraživanje',
    icon: 'search',
    to: '/user/pretrazivanje'
  }
])

onMounted(() => {
  if (token && token.tip === 'user') {
    ime_korisnika.value = token.korisnicko_ime
  } else if (token && token.tip === 'admin') {
    router.push('/admin')
  } else {
    router.push('/login')
  }
})

const logout = () => {
  localStorage.removeItem('token')
  router.push('/login')
}
</script>