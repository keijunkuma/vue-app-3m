<script setup lang="ts">
import Post from './components/Post.vue';
import {ref, onMounted} from 'vue'

const posts = ref<{title:string,url: string }[]>([])
const users = ref<{name:string,email: string }[]>([])
onMounted(async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/photos?_limit=10')
    const data = await response.json()
    posts.value = data;

    const userResponse = await fetch('https://jsonplaceholder.typicode.com/users?_limit=10')
    const userData = await userResponse.json()
    users.value = userData;
})
</script>

<template>
    <div v-for="post in posts" :key="post.id">
        <Post :title="post.title" :image="post.url" />
    </div>
    <div v-for="user in users" :key="user.id">
        <Post :name="user.name" :email="user.email" />
    </div>
    <Post title="Custom Post" image="https://newsatcl-pctr.c.yimg.jp/t/iwiz-yn/rpr/takaguchikota/02779133/title-1796169466726.jpeg?exp=10800&fmt=webp" />
</template>
