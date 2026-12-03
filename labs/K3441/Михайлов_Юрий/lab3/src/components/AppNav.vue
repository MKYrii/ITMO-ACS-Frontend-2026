<template>
  <nav class="navbar navbar-expand-lg bg-white border-bottom sticky-top">
    <div class="container py-2">
      <RouterLink class="navbar-brand brand" to="/">Spb<span>Rent</span></RouterLink>
      <div class="navbar-nav ms-auto align-items-center gap-2">
        <RouterLink class="nav-link" to="/search">Поиск</RouterLink>
        <RouterLink v-if="!user" class="nav-link" to="/login">Войти</RouterLink>
        <RouterLink v-if="!user" class="btn btn-gold" to="/register">Регистрация</RouterLink>
        <RouterLink v-if="user" class="nav-link" to="/account">Личный кабинет</RouterLink>
        <a v-if="user" class="nav-link" href="#" @click.prevent="logout">Выйти</a>
        <button class="btn btn-outline-secondary" @click="toggleTheme">
          {{ theme === 'dark' ? 'Светлая тема' : 'Тёмная тема' }}
        </button>
      </div>
    </div>
  </nav>
</template>
<script setup>import {useAuth} from '../composables/useAuth';
import {useTheme} from '../composables/useTheme';

const {user, logout} = useAuth();
const {theme, toggleTheme} = useTheme();</script>
