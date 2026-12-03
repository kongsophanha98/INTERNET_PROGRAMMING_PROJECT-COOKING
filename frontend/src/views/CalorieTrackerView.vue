<script setup lang="ts">
import { ref } from 'vue';

const dailyGoal = ref(2000);
const consumed = ref(650);
</script>

<template>
  <div class="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-lg mt-8">
    <h1 class="text-3xl font-bold text-gray-800 mb-4">Calorie Tracker</h1>
    <div class="grid grid-cols-2 gap-4 mb-6">
      <div class="bg-blue-50 p-4 rounded border border-blue-100">
        <p class="text-sm text-blue-600 font-medium">Daily Goal</p>
        <p class="text-2xl font-bold text-blue-900">{{ dailyGoal }} kcal</p>
      </div>
      <div class="bg-green-50 p-4 rounded border border-green-100">
        <p class="text-sm text-green-600 font-medium">Consumed</p>
        <p class="text-2xl font-bold text-green-900">{{ consumed }} kcal</p>
      </div>
    </div>
    <p class="text-gray-500 text-sm">Track your daily nutritional intake alongside your custom FitPal recipes!</p>
  </div>
</template>