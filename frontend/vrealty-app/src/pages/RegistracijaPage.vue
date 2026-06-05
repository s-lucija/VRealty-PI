<template>
  <q-page class="register-page">
    <div class="hero">
      <div class="hero-overlay">

        <q-card flat bordered class="bg-grey-10 q-pa-lg form-card">
          <q-card-section class="text-center">
            <div class="text-h5 text-weight-bold q-mb-sm text-white">
              Registracija
            </div>
            <div class="text-grey-4">
              Kreirajte svoj VRealty račun
            </div>
          </q-card-section>

          <q-card-section class="q-gutter-md">
            <q-input
              v-model="ime"
              label="Ime"
              outlined
              dark
              color="grey-3"
              label-color="grey-4"
              clearable
              class="full-width"
            />

            <q-input
              v-model="prezime"
              label="Prezime"
              outlined
              dark
              color="grey-3"
              label-color="grey-4"
              clearable
              class="full-width"
            />

            <q-input
              v-model="email"
              label="Email"
              type="email"
              outlined
              dark
              color="grey-3"
              label-color="grey-4"
              clearable
              class="full-width"
            />

            <q-input
              v-model="korisnickoIme"
              label="Korisničko ime"
              outlined
              dark
              color="grey-3"
              label-color="grey-4"
              clearable
              class="full-width"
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
              class="full-width"
            />

            <q-btn
              label="Registracija"
              unelevated
              class="full-width q-mt-md"
              color="white"
              text-color="black"
              @click="registrirajKorisnika"
            />
          </q-card-section>
        </q-card>

      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const ime = ref('')
const prezime = ref('')
const email = ref('')
const korisnickoIme = ref('')
const lozinka = ref('')

function registrirajKorisnika () {
  if (!ime.value || !prezime.value || !email.value || !korisnickoIme.value || !lozinka.value) {
    alert('Molimo popunite sva polja')
    return
  }

  const noviKorisnik = {
    ime: ime.value,
    prezime: prezime.value,
    email: email.value,
    korisnicko_ime: korisnickoIme.value,
    lozinka: lozinka.value
  }

  console.log('Registriran korisnik:', noviKorisnik)
  alert('Registracija uspješna!')

  ime.value = ''
  prezime.value = ''
  email.value = ''
  korisnickoIme.value = ''
  lozinka.value = ''
}
</script>

<style scoped>
.register-page {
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
  background: rgba(0, 0, 0, 0.65);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px;
  overflow: hidden;
}

.form-card {
  width: 100%;
  max-width: 420px;
}
</style>