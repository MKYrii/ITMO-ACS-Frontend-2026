import {ref} from 'vue';

export function useTheme() {
    const theme = ref(localStorage.getItem('spbRentTheme') || 'light');
    document.documentElement.dataset.theme = theme.value;
    const toggleTheme = () => {
        theme.value = theme.value === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = theme.value;
        localStorage.setItem('spbRentTheme', theme.value);
    };
    return {theme, toggleTheme};
}
