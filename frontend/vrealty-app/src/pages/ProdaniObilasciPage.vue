<template>
  <q-page class="q-pa-md bg-grey-9 text-grey-2">
    <div class="text-h5 text-white text-center q-mb-md">
      Prodani obilasci
    </div>

    <div class="row justify-center q-mb-md">
      <q-btn
        label="Osvježi"
        color="white"
        text-color="black"
        unelevated
        @click="loadProdani()"
      />
    </div>

    <div class="row justify-center">
      <q-card
        flat
        bordered
        class="bg-grey-10"
        style="width: 100%; max-width: 900px;"
      >
        <q-card-section>
          <q-table
            flat
            bordered
            dark
            dense
            :rows="rows"
            :columns="columns"
            row-key="id_obilaska"
            :loading="loading"
            :filter="filter"
            no-data-label="Nema prodanih obilazaka"
            loading-label="Učitavanje..."
          >
            <template #top-right>
              <q-input
                dense
                outlined
                dark
                color="grey-3"
                label-color="grey-4"
                v-model="filter"
                placeholder="Pretraži..."
                clearable
                style="width: 220px"
              />
            </template>

            <template #body-cell-ukupna_zarada="props">
              <q-td :props="props">
                {{ formatEur(props.row.ukupna_zarada) }}
              </q-td>
            </template>
          </q-table>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useQuasar } from 'quasar'

const $q = useQuasar()

const loading = ref(false)
const filter = ref('')
const rows = ref([])

const columns = [
  {
    name: 'naziv_obilaska',
    label: 'Naziv obilaska',
    field: 'naziv_obilaska',
    align: 'left',
    sortable: true
  },
  {
    name: 'broj_kupnji',
    label: 'Broj kupnji',
    field: 'broj_kupnji',
    align: 'center',
    sortable: true
  },
  {
    name: 'ukupna_zarada',
    label: 'Ukupna zarada',
    field: 'ukupna_zarada',
    align: 'right',
    sortable: true
  }
]

onMounted(() => {
  loadProdani()
})

async function loadProdani () {
  loading.value = true
  try {
    const res = await axios.get('http://localhost:3000/api/prodani-obilasci')
    rows.value = res.data
  } catch (e) {
    console.error(e)
    $q.notify({ type: 'negative', message: 'Greška pri dohvaćanju prodanih obilazaka.' })
  } finally {
    loading.value = false
  }
}

function formatEur (value) {
  const num = Number(value || 0)
  return new Intl.NumberFormat('hr-HR', { style: 'currency', currency: 'EUR' }).format(num)
}
</script>