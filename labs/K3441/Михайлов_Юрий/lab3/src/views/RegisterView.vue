<template>
  <div>
    <AppNav/>
    <main class="container py-5 auth-form"><h1>Регистрация</h1>
      <form @submit.prevent="submit"><input v-model="name" class="form-control mb-3" placeholder="Имя" required><input
          v-model="email" type="email" class="form-control mb-3" placeholder="Email" required><input v-model="password"
                                                                                                     type="password"
                                                                                                     class="form-control mb-3"
                                                                                                     placeholder="Пароль"
                                                                                                     required>
        <button class="btn btn-gold">Создать аккаунт</button>
        <p class="text-danger mt-3">{{ error }}</p></form>
    </main>
  </div>
</template>
<script setup>import {ref} from 'vue';
import {useRouter} from 'vue-router';
import {api} from '../services/api';
import AppNav from '../components/AppNav.vue';

const name = ref(''), email = ref(''), password = ref(''), error = ref('');
const router = useRouter();

async function submit() {
  try {
    await api.post('/register', {name: name.value, email: email.value, password: password.value});
    router.push('/login');
  } catch (e) {
    error.value = 'Не удалось зарегистрироваться';
  }
}</script>
