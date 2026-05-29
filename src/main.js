import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia';
import { useGlobalStore } from './stores/global'
import { createRouter, createWebHistory } from 'vue-router';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css'

import 'notyf/notyf.min.css';

import './style.css'




import HomePage from './pages/HomePage.vue';
import LoginPage from './pages/LoginPage.vue';
import Logout from './pages/Logout.vue';
import RegisterPage from './pages/RegisterPage.vue';
import WorkoutsPage from './pages/WorkoutsPage.vue'
import AddWorkout from './pages/AddWorkout.vue'
const pinia = createPinia()

const router = createRouter({
        history: createWebHistory(),
        routes: [
                {
                        path: '/',
                        name: 'Home',
                        component: HomePage
                },
                {
                        path: '/login',
                        name: 'Login',
                        component: LoginPage
                },

                {
                        path: '/logout',
                        name: 'Logout',
                        component: Logout
                },

                {
                        path: '/register',
                        name: 'Register',
                        component: RegisterPage
                },
                {
                        path: '/workouts',
                        name: 'Workouts',
                        component: WorkoutsPage
                },
                {
                        path: '/addWorkout',
                        name: 'AddWorkout',
                        component: AddWorkout
                }


                // {
                //         path: "/:catchAll(.*)",
                //         component: ErrorPage,
                // }

        ]
})
const app = createApp(App)
app.use(pinia)

router.beforeEach((to, from, next) => {
        const { user } = useGlobalStore()

        const guestOnlyRoutes = ['Login', 'Register']
        const token = user.token || localStorage.getItem('token')

        if (guestOnlyRoutes.includes(to.name) && token) {
                next({ name: 'Home' })
        } else {
                next()
        }
})

app.use(router).mount('#app')
