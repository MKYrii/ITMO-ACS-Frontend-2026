<template>
  <div>
    <AppNav/>
    <main>
      <section class="hero py-5">
        <div class="container py-lg-5"><p class="eyebrow">АРЕНДА БЕЗ ЛИШНИХ СЛОВ</p>
          <h1 class="display-4 fw-bold">Найдите место,<br><span>которое станет вашим.</span></h1>
          <p class="lead text-muted">Проверенные квартиры и дома для долгосрочной аренды.</p>
          <RouterLink class="btn btn-primary btn-lg" to="/search">Смотреть объекты</RouterLink>
        </div>
      </section>
      <section class="py-5">
        <div class="container"><h2 class="section-title mb-4">Популярные объекты</h2>
          <div v-if="loading">Загрузка...</div>
          <div v-else class="row g-4">
            <div v-for="item in properties.slice(0,3)" :key="item.id" class="col-md-4">
              <PropertyCard :property="item"/>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>
<script setup>import {onMounted} from 'vue';
import AppNav from '../components/AppNav.vue';
import PropertyCard from '../components/PropertyCard.vue';
import {useProperties} from '../composables/useProperties';

const {properties, loading, load} = useProperties();
onMounted(load);</script>
