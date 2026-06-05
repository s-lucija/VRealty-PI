<template>
  <q-page class="index-page">
    <div class="hero">
      <div class="hero-overlay">
        <div class="content">
          <h1 class="text-h2 text-white q-mb-md">
            Dobrodošli u VRealty
          </h1>

          <p class="text-subtitle1 text-grey-3 hero-text">
            Upoznajte nekretnine na potpuno novi način uz VRealty. Pregledajte virtualne obilaske
            kuća i stanova te istražite svaki detalj iz udobnosti vlastitog doma. Naša platforma
            omogućuje vam jednostavno i pregledno pretraživanje nekretnina, bez žurbe i nepotrebnog
            gubljenja vremena. Bilo da tražite novi dom ili samo želite razgledati ponudu, VRealty
            vam pruža realističan i moderan doživljaj pregleda nekretnina.
          </p>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>

</script>

<style scoped>
:global(html),
:global(body),
:global(#q-app) {
  height: 100%;
  overflow: hidden !important;
}

.index-page {
  position: fixed;
  inset: 0;
  padding: 0 !important;
  margin: 0 !important;
  overflow: hidden !important;
}

.hero {
  width: 100%;
  height: 100%;
  background-image: url('https://360virtualbusinesstours.com/wp-content/uploads/2022/09/360-virtual-tours.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.hero-overlay {
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 32px;
  overflow: hidden;
}

.content {
  max-width: 980px;
}

.hero-text {
  max-width: 900px;
  line-height: 1.6;
  margin: 0 auto;
}
</style>