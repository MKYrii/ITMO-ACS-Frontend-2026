<template>
  <div>
    <AppNav/>
    <main class="container py-5"><h1>Светлая квартира у парка</h1>
      <p>65 000 ₽ / месяц</p>
      <section class="chat-box"><h2>Чат по сделке</h2>
        <div class="chat-history">
          <div v-for="m in messages" :key="m.id" class="chat-message">{{ m.text }}</div>
        </div>
        <form class="d-flex gap-2" @submit.prevent="send"><input v-model="text" class="form-control" required>
          <button class="btn btn-primary">Отправить</button>
        </form>
      </section>
    </main>
  </div>
</template>
<script setup>import {ref, onMounted} from 'vue';
import AppNav from '../components/AppNav.vue';
import {api} from '../services/api';
import {useAuth} from '../composables/useAuth';

const messages = ref([]), text = ref('');
const {user} = useAuth();
const load = async () => {
  if (user.value) messages.value = (await api.get('/messages', {params: {userId: user.value.id, propertyId: 1}})).data
};
const send = async () => {
  await api.post('/messages', {
    recipient: 'Алексей Смирнов',
    text: text.value,
    date: new Date().toLocaleDateString('ru-RU'),
    userId: user.value.id,
    propertyId: 1,
    own: true
  });
  text.value = '';
  load()
};
onMounted(load);</script>
