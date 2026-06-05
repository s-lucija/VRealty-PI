<template>
  <q-page class="fullscreen-page">
    <div class="hero">
      <div class="hero-overlay">

        <h4 class="text-h5 text-white text-center page-title">
          Unos novog virtualnog obilaska
        </h4>

        <div class="form-wrapper">
          <q-card flat bordered class="q-pa-md dark-card form-card">
            <q-input
              filled
              v-model="id"
              label="ID obilaska"
              readonly
              class="q-mb-md dark-input"
            />

            <q-input
              filled
              v-model="naziv"
              label="Naziv obilaska"
              class="q-mb-md dark-input"
            />

            <q-input
              filled
              v-model="nekretnina"
              label="Nekretnina"
              class="q-mb-md dark-input"
            />

            <q-input
              filled
              type="textarea"
              v-model="opis"
              label="Opis"
              class="q-mb-md dark-input"
            />

            <q-input
              filled
              v-model="slika"
              label="URL slike"
              class="q-mb-md dark-input"
            />

            <div class="row q-gutter-sm justify-center q-mt-md">
              <q-btn
                label="Spremi"
                color="white"
                text-color="black"
                unelevated
                @click="insertObilazak"
              />
              <q-btn
                label="Odustani"
                color="negative"
                text-color="white"
                unelevated
                @click="odustani"
              />
            </div>
          </q-card>
        </div>

        <q-dialog
          v-model="dialogOpen"
          position="top"
          class="top-dialog"
        >
          <q-card class="dialog-card">
            <q-card-section class="row items-center q-gutter-sm">
              <q-icon
                :name="dialogType === 'success' ? 'check_circle' : 'error'"
                size="md"
              />
              <div class="text-h6">
                {{ dialogType === 'success' ? 'Uspjeh' : 'Greška' }}
              </div>
            </q-card-section>

            <q-card-section class="text-body1">
              {{ dialogMessage }}
            </q-card-section>

            <q-card-actions align="right">
              <q-btn
                label="OK"
                color="white"
                text-color="black"
                unelevated
                v-close-popup
              />
            </q-card-actions>
          </q-card>
        </q-dialog>

      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const id = ref(1)
const naziv = ref('')
const nekretnina = ref('')
const opis = ref('')
const slika = ref('')

const dialogOpen = ref(false)
const dialogType = ref('success')
const dialogMessage = ref('')

function openDialog (type, msg) {
  dialogType.value = type
  dialogMessage.value = msg
  dialogOpen.value = true
}

async function insertObilazak () {
  try {
    await axios.post('http://localhost:3000/api/unos_obilaska', {
      id: id.value,
      naziv: naziv.value,
      nekretnina: nekretnina.value,
      opis: opis.value,
      slika: slika.value
    })

    openDialog('success', 'Virtualni obilazak je uspješno dodan!')
    id.value++
    odustani()
  } catch (e) {
    console.error(e)
    openDialog('error', 'Greška pri dodavanju obilaska.')
  }
}

function odustani () {
  naziv.value = ''
  nekretnina.value = ''
  opis.value = ''
  slika.value = ''
}
</script>

<style scoped>
.fullscreen-page {
  padding: 0;
  margin: 0;
  min-height: 100vh;
}

.hero {
  width: 100%;
  min-height: 100vh;
  background-image: url('https://images.unsplash.com/photo-1568605114967-8130f3a36994');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
}

.hero-overlay {
  min-height: 100vh;
  background: rgba(0, 0, 0, 0.65);
  display: flex;
  flex-direction: column;
  padding: 32px 24px;
}

.page-title {
  margin-top: 12px;
  margin-bottom: 12px;
}

.form-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.form-card {
  width: 100%;
  max-width: 520px;
}

.dark-card {
  background-color: #1e1e1e;
  border-radius: 12px;
}

.dark-input :deep(.q-field__control),
.dark-input :deep(.q-field__native),
.dark-input :deep(.q-field__label) {
  color: white !important;
}

.dark-input :deep(.q-field--filled) {
  background-color: #121212 !important;
}

.top-dialog :deep(.q-dialog__inner) {
  margin-top: 24px;
}

.dialog-card {
  min-width: 320px;
  background: #1e1e1e;
  color: white;
  border-radius: 12px;
}
</style>