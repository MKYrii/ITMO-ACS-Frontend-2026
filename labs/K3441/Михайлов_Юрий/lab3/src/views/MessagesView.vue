<template>
  <div>
    <AppNav/>
    <main class="container py-5"><h1>Сообщения и сделки</h1>
      <div class="list-group mt-4">
        <RouterLink v-for="m in messages" :key="m.id" to="/transaction" class="list-group-item"><strong>{{
            m.recipient
          }}</strong>
          <p>{{ m.text }}</p><small>{{ m.date }}</small></RouterLink>
      </div>
    </main>
  </div>
</template>
<script setup>import {ref, onMounted} from 'vue';
import AppNav from '../components/AppNav.vue';
import {api} from '../services/api';
import {useAuth} from '../composables/useAuth';

const messages = ref([]);
const {user} = useAuth();
onMounted(async () => {
  if (user.value) messages.value = (await api.get('/messages', {params: {userId: user.value.id}})).data;
});</script>
