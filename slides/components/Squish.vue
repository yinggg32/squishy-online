<script setup>
// 會被「捏」的圖：滑鼠按住會壓扁，放開彈回來（簡報上也能捏）
defineProps({ src: String, w: { type: String, default: '180px' } })
</script>
<template><img :src="src" class="sq" :style="{ width: w }" draggable="false" /></template>
<style scoped>
.sq { border-radius: 24px; cursor: pointer; transition: transform .45s cubic-bezier(.3, 1.8, .4, 1); box-shadow: 0 10px 30px #c9799d33; }
.sq:hover { transform: scale(1.04); }
.sq:active { transform: scale(1.18, .78); transition: transform .12s ease-out; }
</style>
