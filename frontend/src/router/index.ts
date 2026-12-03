import { createRouter, createWebHistory } from 'vue-router';
import AddRecipeView from '../views/AddRecipeView.vue';
import RecipeDetailView from '../views/RecipeDetailView.vue';
import CalorieTrackerView from '../views/CalorieTrackerView.vue';

const routes = [
  {
    path: '/',
    name: 'AddRecipe',
    component: AddRecipeView,
  },
  {
    path: '/recipes/:id',
    name: 'RecipeDetail',
    component: RecipeDetailView,
    props: true,
  },
  {
    path: '/tracker',
    name: 'CalorieTracker',
    component: CalorieTrackerView,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;