<template>
  <q-page class="page">
    <div class="hero">
      <div class="hero-overlay">

        <h4 class="text-h5 text-white text-center page-title">
          Pretraživanje virtualnih obilazaka
        </h4>

        <div class="search-panel">
          <div class="row items-center q-gutter-sm search-bar">
            <q-input
              v-model="searchQuery"
              label="Unesi pojam za pretraživanje"
              outlined
              dense
              clearable
              class="col white-input"
              placeholder="Upiši naziv ili nekretninu"
            />

            <q-option-group
              v-model="searchBy"
              :options="searchOptions"
              type="radio"
              inline
              color="white"
              class="q-ml-md"
            />

            <q-btn
              label="Traži"
              color="white"
              text-color="black"
              unelevated
              class="q-ml-md"
              @click="searchObilasci"
            />
          </div>
        </div>

        <div class="row q-gutter-md justify-center q-mt-lg">
          <q-card
            v-for="obilazak in filteredObilasci"
            :key="obilazak.id"
            class="my-card col-12 col-sm-6 col-md-4 q-mb-md"
            bordered
            flat
          >
            <img
              :src="obilazak.slika"
              :alt="obilazak.naziv"
              class="card-img"
            />

            <q-card-section>
              <div class="text-h6 text-white q-mb-xs">{{ obilazak.naziv }}</div>
              <div class="text-subtitle2 text-grey-3 q-mb-sm">{{ obilazak.nekretnina }}</div>
              <div class="text-body2 text-grey-2 q-mb-sm">{{ obilazak.opis }}</div>

              <div class="row justify-end q-mt-sm">
                <q-btn
                  label="Detalji"
                  color="white"
                  text-color="black"
                  size="sm"
                  unelevated
                />
              </div>
            </q-card-section>
          </q-card>
        </div>

      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const obilasci = ref([])
const filteredObilasci = ref([])
const searchQuery = ref('')
const searchBy = ref('naziv')

const searchOptions = [
  { label: 'Po nazivu', value: 'naziv' },
  { label: 'Po nekretnini', value: 'nekretnina' }
]

onMounted(() => {
  loadObilasci()
})

async function loadObilasci () {
  try {
    const result = await axios.get('http://localhost:3000/api/virtualni-obilasci')
    obilasci.value = result.data
    filteredObilasci.value = [...obilasci.value]
  } catch (error) {
    console.error(error)
  }
}

function searchObilasci () {
  const query = (searchQuery.value || '').toLowerCase().trim()
  if (!query) {
    filteredObilasci.value = [...obilasci.value]
    return
  }
  filteredObilasci.value = obilasci.value.filter(o =>
    String(o?.[searchBy.value] || '').toLowerCase().includes(query)
  )
}
</script>

<style scoped>
.page {
  padding: 0;
  margin: 0;
  height: 100vh;
  overflow: hidden;
}

.hero {
  width: 100%;
  height: 100vh;
  background-image: url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
  overflow: hidden;
}

.hero-overlay {
  height: 100vh;
  background: rgba(0, 0, 0, 0.65);
  padding: 32px 24px;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
}

.page-title {
  margin-top: 8px;
  margin-bottom: 24px;
}

.search-panel {
  max-width: 1040px;
  margin: 0 auto;
  padding: 16px 20px;
  background-color: #1b1b1b;
  border-radius: 14px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);
}

.search-bar {
  max-width: 1000px;
  margin: 0 auto;
  flex-wrap: wrap;
}

.search-panel .q-btn {
  height: 40px;
}

.my-card {
  border-radius: 12px;
  overflow: hidden;
  background-color: #1e1e1e;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.my-card:hover {
  transform: scale(1.02);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
}

.card-img {
  width: 100%;
  height: 250px;
  object-fit: cover;
  object-position: center;
  background-color: #111;
}

.white-input :deep(.q-field__control),
.white-input :deep(.q-field__native),
.white-input :deep(.q-field__label),
.white-input :deep(.q-field__placeholder) {
  color: white !important;
}

.white-input :deep(.q-field__control) {
  background-color: #121212;
  border-radius: 8px;
}

.white-input :deep(.q-field--outlined .q-field__control:before),
.white-input :deep(.q-field--outlined .q-field__control:after) {
  border-color: #555;
}

:deep(.q-option-group) .q-radio__label {
  color: white !important;
}
</style>