import {createRouter, createWebHistory} from 'vue-router';
import HomeView from './views/HomeView.vue';
import SearchView from './views/SearchView.vue';
import PropertyView from './views/PropertyView.vue';
import LoginView from './views/LoginView.vue';
import AccountView from './views/AccountView.vue';
import RegisterView from './views/RegisterView.vue';
import MessagesView from './views/MessagesView.vue';
import TransactionView from './views/TransactionView.vue';

export default createRouter({
    history: createWebHistory(),
    routes: [{path: '/', component: HomeView}, {path: '/search', component: SearchView}, {
        path: '/property/:id',
        component: PropertyView
    }, {path: '/login', component: LoginView}, {path: '/register', component: RegisterView}, {
        path: '/account',
        component: AccountView
    }, {path: '/messages', component: MessagesView}, {path: '/transaction', component: TransactionView}]
});
