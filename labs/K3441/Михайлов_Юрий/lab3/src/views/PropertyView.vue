<template>
  <div>
    <AppNav/>
    <main class="container py-5"><h1>{{ property?.title }}</h1><img v-if="property" class="img-fluid rounded mb-4"
                                                                    :src="'/' + property.image">
      <p>{{ property?.description }}</p><strong v-if="property">{{ property.price.toLocaleString('ru-RU') }} ₽ /
        месяц</strong></main>
  </div>
</template>
<script setup>import {computed, onMounted} from 'vue';
import {useRoute} from 'vue-router';
import AppNav from '../components/AppNav.vue';
import {useProperties} from '../composables/useProperties';

const route = useRoute();
const {properties, load} = useProperties();
const property = computed(() => properties.value.find(x => String(x.id) === route.params.id));
onMounted(load);</script>
