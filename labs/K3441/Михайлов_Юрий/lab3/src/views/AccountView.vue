<template>
  <div>
    <AppNav/>
    <main class="container py-5"><p class="eyebrow">ЛИЧНЫЙ КАБИНЕТ</p>
      <h1 class="section-title mb-4">Мои объекты</h1>
      <p>Добро пожаловать, {{ user?.name }}!</p>
      <div class="row g-4">
        <div class="col-md-6">
          <RouterLink to="/transaction" class="property-card p-4 d-block text-decoration-none text-dark"><p
              class="eyebrow">АРЕНДУЕТЕ</p>
            <h2 class="h4">Светлая квартира у парка</h2>
            <p class="text-muted">65 000 ₽ / месяц · до 12.10.2026</p><span class="badge text-bg-success">Активна</span>
          </RouterLink>
        </div>
        <div class="col-md-6">
          <div class="property-card p-4"><p class="eyebrow">ИСТОРИЯ</p>
            <h2 class="h4">Мои сообщения и сделки</h2>
            <RouterLink to="/messages" class="btn btn-primary">Открыть историю</RouterLink>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
<script setup>import AppNav from '../components/AppNav.vue';
import {useAuth} from '../composables/useAuth';

const {user} = useAuth();</script>
