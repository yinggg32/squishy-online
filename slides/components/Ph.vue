<script setup>
// 素材占位框：之後把照片／影片放進 public/media/，再把 <Ph> 換成 <img> 或 <video>
defineProps({ label: String, icon: { type: String, default: '📷' }, h: { type: String, default: '220px' } })
</script>
<template>
  <div class="ph" :style="{ height: h }">
    <div class="ph-icon">{{ icon }}</div>
    <div class="ph-label">{{ label }}</div>
    <div class="ph-tip">待補素材</div>
  </div>
</template>
<style scoped>
.ph { border: 3px dashed #f3a6c4; border-radius: 22px; background: repeating-linear-gradient(-45deg, #fff6fa 0 14px, #ffeef5 14px 28px); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; color: #b0557d; text-align: center; padding: 12px; }
.ph-icon { font-size: 2.4rem; animation: bob 2.4s ease-in-out infinite; }
.ph-label { font-weight: 700; font-size: 1.05rem; }
.ph-tip { font-size: .75rem; opacity: .65; letter-spacing: .1em; }
@keyframes bob { 0%,100% { transform: translateY(0) scale(1, 1); } 50% { transform: translateY(-4px) scale(1.06, .94); } }
</style>
