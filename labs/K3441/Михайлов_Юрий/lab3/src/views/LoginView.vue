<template>
  <div>
    <AppNav/>
    <main class="container py-5"><h1>Вход</h1>
      <form @submit.prevent="submit"><input v-model="email" class="form-control mb-3" placeholder="Email"><input
          v-model="password" type="password" class="form-control mb-3" placeholder="Пароль">
        <button class="btn btn-primary">Войти</button>
        <p class="text-danger">{{ error }}</p></form>
    </main>
  </div>
</template>
<script setup>import {ref} from 'vue';
import {useRouter} from 'vue-router';
import AppNav from '../components/AppNav.vue';
import {useAuth} from '../composables/useAuth';

const email = ref(''), password = ref(''), error = ref('');
const router = useRouter();
const {login} = useAuth();

async function submit() {
  try {
    await login(email.value, password.value);
    router.push('/account')
  } catch (e) {
    error.value = 'Неверные данные';
  }
}</script>
