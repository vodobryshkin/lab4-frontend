import { createRouter, createWebHistory } from 'vue-router'
import Start from '@/components/pages/Start.vue'
import Main from "@/components/pages/Main.vue";

const routes = [
    {
        path: '/',
        name: 'start',
        component: Start,
    },
    {
        path: '/app',
        name: 'app',
        component: Main,
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

router.beforeEach((to, from, next) => {
    const jwt = localStorage.getItem('jwt')

    const protectedRoutes = ['app']

    if (protectedRoutes.includes(to.name) && !jwt) {
        next({ name: 'start' })
    } else {
        next()
    }
})

export default router;
