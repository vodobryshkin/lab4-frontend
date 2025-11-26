import { createApp } from 'vue';
import App from './App.vue';
import './styles/button.css';
import './styles/input.css';
import './styles/auth-form.css';
import './styles/header.css';
import './styles/page.css';

import Vue3Toastify from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';
import router from "@/router/index.js";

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

