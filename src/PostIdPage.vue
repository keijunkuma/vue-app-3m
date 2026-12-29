<script setup lang="ts">

import {ref,watch} from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const post = ref<{title:string,url: string }>({id: 0, title: '', url: ''})

watch(
    () => route.params.id,
    async (newId) => {
        if (!newId) return;
    
    
)
    const response = await fetch('https://jsonplaceholder.typicode.com/photos/' + to.params.id)
    const data = await response.json()
    post.value = data;
    },
    { immediate: true }

})
</script>

<template>
    <div>{{ post.title }}</div>
    <img :src="post.url"/>
</template>
