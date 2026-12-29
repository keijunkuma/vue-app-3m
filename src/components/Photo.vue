<script setup lang="ts">
defineProps(['title',"body"])
</script>

<style scoped>
    div {
        border: 1px solid #ccc;
        padding: 10px;
        margin: 10px;
    }
    img {
        width: 100px;
        height: 100px;
    }
</style>

<template> 
    <div>
        <div>{{ title }}</div>
        <div>{{ body }}</div>
    </div>

</template>