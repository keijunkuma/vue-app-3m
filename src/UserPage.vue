<script setup lang="ts">
import User from './components/User.vue';
import {ref, onMounted} from 'vue'

const users = ref<{name:string,email: string }[]>([])
onMounted(async () => {
    const userResponse = await fetch('https://jsonplaceholder.typicode.com/users?_limit=10')
    const userData = await userResponse.json()
    users.value = userData;
})
</script>

<template>
    <div v-for="user in users" :key="user.id">
        <User :name="user.name" :email="user.email" />
    </div>
</template>
