<script setup>
import { onMounted } from "vue"
import { useRouter } from "vue-router"
import { Notyf } from "notyf"
import { useGlobalStore } from "../stores/global"

const router = useRouter();
const notyf = new Notyf();
const { userWorkouts, getUserWorkouts } = useGlobalStore()

onMounted(async () => {
    await getUserWorkouts()
})

const handleAddWorkout = () => {
    router.push({ name: 'AddWorkout' })
}
</script>

<template>
    <div class="container py-5">
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h2 class="mb-0">My Workouts</h2>
            <button class="btn btn-primary" @click="handleAddWorkout">Add Workout</button>
        </div>
        <div v-if="userWorkouts.items.length === 0" class="text-muted">
            No workouts found.
        </div>

        <div class="table-responsive" v-else>
            <table class="table table-hover align-middle">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Duration</th>
                        <th>Status</th>
                        <th>Date Added</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(workout, index) in userWorkouts.items" :key="workout._id">
                        <td>{{ index + 1 }}</td>
                        <td>{{ workout.name }}</td>
                        <td>{{ workout.duration }}</td>
                        <td>
                            <span class="badge"
                                :class="workout.status === 'completed' ? 'bg-success' : 'bg-warning text-dark'">
                                {{ workout.status }}
                            </span>
                        </td>
                        <td>{{ new Date(workout.dateAdded).toLocaleDateString() }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>