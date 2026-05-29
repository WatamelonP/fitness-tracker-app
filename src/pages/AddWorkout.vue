<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useGlobalStore } from "../stores/global";
import api from '../api';
import { Notyf } from 'notyf';

const router = useRouter();
const notyf = new Notyf();

const name = ref('');
const duration = ref('');

const isEnabled = computed(() => 
  name.value.trim().length > 0 && duration.value.trim().length > 0
)

async function handleSubmit() {
  try {
    await api.post("/workouts/addWorkout", {
      name: name.value,
      duration: duration.value
    });
    notyf.success("Workout added successfully");
    router.push({ name: 'Workouts' });
  } catch (err) {
    console.log(err) 
    notyf.error("Failed to add workout");
  }
}
</script>

<template>
  <div class="container my-5" style="max-width: 500px">
    <h2 class="mb-4">Add New Workout</h2>
    <form @submit.prevent="handleSubmit">
      <div class="mb-3">
        <label class="form-label">Workout Name</label>
        <input type="text" class="form-control" v-model="name" placeholder="e.g. Push ups" />
      </div>
      <div class="mb-3">
        <label class="form-label">Duration</label>
        <input type="text" class="form-control" v-model="duration" placeholder="e.g. 30 mins" />
      </div>
      <div class="d-grid mt-4">
        <button type="submit" class="btn btn-primary" :disabled="!isEnabled">
          Add Workout
        </button>
      </div>
    </form>
  </div>
</template>