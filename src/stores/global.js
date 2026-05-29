import { defineStore } from 'pinia';
import { reactive, computed, ref } from 'vue';
import api from '../api';

export const useGlobalStore = defineStore('global', () => {
  let user = reactive({
    token: localStorage.getItem('token'),
    email: "",
    isAdmin: false
  });

  async function getUserDetails(token) {
    if (!token) {
      user.token = "";
      user.email = "";
      user.isAdmin = false;
      return;
    }
    let { data } = await api.get('/users/details');
    user.token = token;
    user.email = data.user.email;
    user.isAdmin = data.user.isAdmin;
  }

  let userWorkouts = reactive({
    items: [],
    totalAmount: 0,
  });


  const workoutsCount = computed(() => userWorkouts.items?.length ?? 0);

  async function getUserWorkouts() {
    try {
      const res = await api.get('/workouts/getMyWorkouts');

      if (res.data.workouts) {
        userWorkouts.items = res.data.workouts;
        userWorkouts.totalAmount = res.data.workouts.length;
      } else {
        userWorkouts.items = [];
        userWorkouts.totalAmount = 0;
      }
    } catch (error) {
      console.log(error);
    }
  }


  const showResetModal = ref(false);

  if (user.token) {
    getUserDetails(user.token);
    getUserWorkouts();
  }

  const isDark = ref(false)

  function toggleDark() {
    isDark.value = !isDark.value
    document.documentElement.classList.toggle('dark', isDark.value)
  }

  return {
    user,
    getUserDetails,
    userWorkouts,
    workoutsCount,
    getUserWorkouts,
    showResetModal,
    isDark,
    toggleDark
  };
});