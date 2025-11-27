import { createApp } from 'vue';
import App from './App.vue';

import Vue3Toastify from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';
import router from "@/router/index.js";

import './styles/auth/buttons.css'
import './styles/auth/adaptive.css'
import './styles/auth/auth-form.css'
import './styles/auth/header.css'
import './styles/auth/fields.css'

import './styles/page.css'

const app = createApp(App);

app.use(Vue3Toastify, {
    position: 'top-right',
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
});

app.use(router);
app.mount('#app');

