<script setup>
import { ref, onMounted } from 'vue';

const isDark = ref(true);

onMounted(() => {
  const saved = localStorage.getItem('theme');
  isDark.value = saved !== 'light';
  document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light');
});

const toggle = () => {
  isDark.value = !isDark.value;
  const theme = isDark.value ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
};
</script>

<template>
  <button
    @click="toggle"
    class="px-4 py-2 rounded-full border border-[var(--md-sys-color-outline)] text-sm"
  >
    {{ isDark ? '☀️' : '🌙' }}
  </button>
</template>
