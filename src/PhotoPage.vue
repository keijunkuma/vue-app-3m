<script setup lang="ts">
import Photo from './components/Photo.vue';
import {ref, onMounted} from 'vue'

const photos = ref<{title:string,body: string }[]>([])

onMounted(async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
    const data = await response.json()
    photos.value = data;

})
</script>

<template>
    <div v-for="photo in photos" :key="photo.id">
        <Photo :title="photo.title" :body="photo.body" />
    </div>
    <Photo title="Custom Post" body="This is a custom photo." />
</template>
