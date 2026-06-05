<template>
  <q-page class="page">
    <div class="hero">
      <div class="hero-overlay">

        <h4 class="text-h5 text-white text-center page-title">
          Zadnji dodani virtualni obilasci
        </h4>

        <div class="row q-gutter-md justify-center">
          <q-card
            v-for="obilazak in zadnjaTri"
            :key="obilazak.id"
            class="my-card col-12 col-sm-6 col-md-4 q-mb-md"
            bordered
            flat
          >
            <img
              v-if="obilazak.slika"
              :src="obilazak.slika"
              :alt="obilazak.naziv"
              class="card-img"
            />

            <q-card-section>
              <div class="text-h6 text-white q-mb-xs">
                {{ obilazak.naziv }}
              </div>
              <div class="text-subtitle2 text-grey-3 q-mb-sm">
                {{ obilazak.nekretnina }}
              </div>
              <div class="text-body2 text-grey-2 q-mb-sm">
                {{ obilazak.opis }}
              </div>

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

const zadnjaTri = ref([])

onMounted(() => {
  loadZadnjaTri()
})

async function loadZadnjaTri () {
  try {
    const res = await axios.get('http://localhost:3000/api/virtualni-obilasci-zadnja-tri')
    zadnjaTri.value = res.data
  } catch (err) {
    console.error('Greška pri dohvaćanju zadnjih obilazaka:', err)
  }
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
  background-image: url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c');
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
</style>