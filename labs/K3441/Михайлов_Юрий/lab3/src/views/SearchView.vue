<template>
  <div>
    <AppNav/>
    <main class="container py-5"><h1>Каталог объектов</h1>
      <div class="filter-box row g-3 mb-4">
        <div class="col-md-4"><label>Поиск</label><input v-model="query" class="form-control"
                                                         placeholder="Название или район"></div>
        <div class="col-md-3"><label>Тип</label><select v-model="type" class="form-select">
          <option value="">Все типы</option>
          <option>Квартира</option>
          <option>Дом</option>
          <option>Студия</option>
        </select></div>
        <div class="col-md-3"><label>Сортировка</label><select v-model="sort" class="form-select">
          <option value="default">По умолчанию</option>
          <option value="cheap">Сначала дешевле</option>
          <option value="expensive">Сначала дороже</option>
        </select></div>
        <div class="col-md-2 d-flex align-items-end">
          <button class="btn btn-outline-secondary w-100" @click="reset">Сбросить</button>
        </div>
      </div>
      <div class="row g-4">
        <div v-for="item in filtered" :key="item.id" class="col-md-4">
          <PropertyCard :property="item"/>
        </div>
      </div>
      <p v-if="!filtered.length" class="text-muted">Объекты не найдены.</p></main>
  </div>
</template>
<script setup>import {ref, computed, onMounted} from 'vue';
import AppNav from '../components/AppNav.vue';
import PropertyCard from '../components/PropertyCard.vue';
import {useProperties} from '../composables/useProperties';

const query = ref(''), type = ref(''), sort = ref('default');
const {properties, load} = useProperties();
const filtered = computed(() => {
  let list = properties.value.filter(x => (x.title + ' ' + x.location).toLowerCase().includes(query.value.toLowerCase()) && (!type.value || x.type === type.value));
  if (sort.value === 'cheap') list.sort((a, b) => a.price - b.price);
  if (sort.value === 'expensive') list.sort((a, b) => b.price - a.price);
  return list;
});
const reset = () => {
  query.value = '';
  type.value = '';
  sort.value = 'default';
};
onMounted(load);</script>
