import {ref, computed} from 'vue';
import {api} from '../services/api';

export function useProperties() {
    const properties = ref([]);
    const loading = ref(false);
    const error = ref('');
    const load = async () => {
        loading.value = true;
        error.value = '';
        try {
            properties.value = (await api.get('/properties')).data;
        } catch (e) {
            error.value = 'Не удалось загрузить объекты. Запустите npm run api';
        } finally {
            loading.value = false;
        }
    };
    const findById = (id) => computed(() => properties.value.find((item) => String(item.id) === String(id)));
    return {properties, loading, error, load, findById};
}
