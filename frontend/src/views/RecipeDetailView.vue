<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { recipesApi } from '@/api/recipesApi';

const route = useRoute();
const router = useRouter();

// Define an explicit interface or use 'any' to bypass strict property checks for M1
const recipe = ref<any>({
  title: '',
  prepTime: 0,
  servings: 1,
  steps: ''
});
const loading = ref(true);

onMounted(async () => {
  try {
    const response = await recipesApi.get(Number(route.params.id));
    recipe.value = response;
  } catch (error) {
    console.error('Failed to load recipe', error);
  } finally {
    loading.value = false;
  }
});
</script>