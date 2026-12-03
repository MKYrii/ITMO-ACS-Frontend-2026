<template>
  <article class="property-card h-100"><img class="property-image w-100" :src="'/' + property.image"
                                            :alt="property.title">
    <div class="p-4"><span class="badge badge-soft">{{ property.type }}</span>
      <h3 class="h5 mt-2">{{ property.title }}</h3>
      <p class="text-muted small">{{ property.location }} район</p>
      <div class="d-flex justify-content-between"><strong>{{ property.price.toLocaleString('ru-RU') }} ₽</strong>
        <RouterLink class="link-dark" :to="`/property/${property.id}`">Подробнее</RouterLink>
      </div>
    </div>
  </article>
</template>
<script setup>defineProps({property: {type: Object, required: true}});</script>
