import {ref} from 'vue';
import {api} from '../services/api';

export function useAuth() {
    const user = ref(JSON.parse(localStorage.getItem('spbRentUser') || 'null'));

    const login = async (email, password) => {
        const response = await api.post('/login', {email, password});
        user.value = response.data.user;
        localStorage.setItem('spbRentUser', JSON.stringify(response.data.user));
        localStorage.setItem('spbRentToken', response.data.accessToken);
    };

    const logout = () => {
        user.value = null;
        localStorage.removeItem('spbRentUser');
        localStorage.removeItem('spbRentToken');
    };

    return {user, login, logout};
}
