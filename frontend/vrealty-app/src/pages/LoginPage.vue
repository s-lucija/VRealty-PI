<template>
  <q-page class="login-page">

    <div class="hero">
      <div class="hero-overlay">

        <q-card flat bordered class="bg-grey-10 q-pa-lg form-card">
          <q-card-section class="text-center">
            <div class="text-h5 text-weight-bold q-mb-sm text-white">
              Prijava
            </div>
            <div class="text-grey-4">
              Prijavite se u VRealty
            </div>
          </q-card-section>

          <q-card-section class="q-gutter-md">
            <q-input
              v-model="korisnickoIme"
              label="Korisničko ime"
              outlined
              dark
              color="grey-3"
              label-color="grey-4"
              clearable
            />

            <q-input
              v-model="lozinka"
              label="Lozinka"
              type="password"
              outlined
              dark
              color="grey-3"
              label-color="grey-4"
              clearable
            />

            <q-btn
              label="Prijava"
              unelevated
              color="white"
              text-color="black"
              class="full-width q-mt-md"
              @click="prijavaKorisnika"
            />
          </q-card-section>
        </q-card>

      </div>
    </div>

  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

const korisnickoIme = ref('')
const lozinka = ref('')
const router = useRouter()
const $q = useQuasar()

async function prijavaKorisnika () {
  if (!korisnickoIme.value || !lozinka.value) {
    $q.notify({ type: 'negative', message: 'Unesite korisničko ime i lozinku' })
    return
  }

  try {
    const res = await axios.post('http://localhost:3000/api/login', {
      korisnicko_ime: korisnickoIme.value,
      lozinka: lozinka.value
    })

    localStorage.setItem('token', JSON.stringify(res.data.user))

    res.data.user.tip === 'admin'
      ? router.push('/admin')
      : router.push('/user')

  } catch {
    $q.notify({ type: 'negative', message: 'Neispravni podaci' })
  }
}
</script>

<style scoped>
.login-page {
  position: fixed;
  inset: 0;
  padding: 0 !important;
  overflow: hidden;
}

.hero {
  width: 100vw;
  height: 100vh;
  background-image: url('https://images.unsplash.com/photo-1560518883-ce09059eeffa');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.hero-overlay {
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.65);
  display: flex;
  justify-content: center;
  align-items: center;
}

.form-card {
  width: 100%;
  max-width: 420px;
}
</style>