<template>
  <q-page class="page">
    <div class="hero">
      <div class="hero-overlay">

        <h4 class="text-h5 text-white text-center page-title">
          Popis virtualnih obilazaka
        </h4>

        <div class="row q-gutter-md justify-center">
          <div
            v-for="obilazak in obilasci"
            :key="obilazak.id"
            class="col-12 col-sm-6 col-md-4 q-mb-md"
          >
            <div class="flip-card" :class="{ flipped: flippedId === obilazak.id }">
              <div class="flip-card-inner">
                <div class="flip-card-front">
                  <img
                    :src="obilazak.slika"
                    :alt="obilazak.naziv"
                    class="card-img"
                  />
                  <q-card-section>
                    <div class="text-h6 text-white q-mb-xs">{{ obilazak.naziv }}</div>
                    <div class="text-subtitle2 text-grey-3 q-mb-sm">{{ obilazak.nekretnina }}</div>
                    <div class="text-body2 text-grey-2 q-mb-sm">{{ obilazak.opis }}</div>
                    <div class="row justify-end">
                      <q-btn
                        label="Detalji"
                        color="white"
                        text-color="black"
                        size="sm"
                        unelevated
                        @click="flipCard(obilazak.id)"
                      />
                    </div>
                  </q-card-section>
                </div>

                <div class="flip-card-back">
                  <q-card-section class="row items-center justify-center column">
                    <div class="text-h6 text-white q-mb-md">{{ obilazak.naziv }}</div>

                    <q-btn
                      v-if="!obilazak.kupljen"
                      label="Kupi virtualni obilazak"
                      color="white"
                      text-color="black"
                      unelevated
                      class="q-mb-md"
                      @click="kupiObilazak(obilazak)"
                    />

                    <div v-else class="text-positive q-mb-md">
                      Kupili ste virtualni obilazak!
                    </div>

                    <q-btn
                      flat
                      label="Natrag"
                      color="grey-4"
                      @click="flipCard(null)"
                    />
                  </q-card-section>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useQuasar } from 'quasar'

const $q = useQuasar()
const obilasci = ref([])
const flippedId = ref(null)

onMounted(() => loadObilasci())

async function loadObilasci () {
  try {
    const res = await axios.get('http://localhost:3000/api/virtualni-obilasci')
    obilasci.value = res.data.map(o => ({ ...o, kupljen: false }))
  } catch (e) {
    console.error(e)
  }
}

function flipCard (id) {
  flippedId.value = flippedId.value === id ? null : id
}

async function kupiObilazak (obilazak) {
  const token = JSON.parse(localStorage.getItem('token'))
  if (!token) {
    $q.notify({ type: 'negative', message: 'Morate biti prijavljeni.' })
    return
  }

  try {
    await axios.post('http://localhost:3000/api/kupi-obilazak', {
      korisnik_id: token.id,
      obilazak_id: obilazak.id
    })
    obilazak.kupljen = true
    $q.notify({ type: 'positive', message: 'Kupili ste virtualni obilazak!' })
    flippedId.value = null
  } catch (e) {
    console.error(e)
    $q.notify({ type: 'negative', message: 'Greška pri kupnji.' })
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
  background-image: url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6');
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

.flip-card {
  perspective: 1000px;
  width: 100%;
  height: 450px;
}

.flip-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

.flip-card.flipped .flip-card-inner {
  transform: rotateY(180deg);
}

.flip-card-front,
.flip-card-back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  border-radius: 12px;
  overflow: hidden;
  background-color: #1e1e1e;
}

.flip-card-back {
  transform: rotateY(180deg);
  display: flex;
  justify-content: center;
  align-items: center;
}

.card-img {
  width: 100%;
  height: 250px;
  object-fit: cover;
  object-position: center;
  background-color: #111;
}
</style>