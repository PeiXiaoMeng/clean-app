
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import Task from './views/Task.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Task',
    component: Task,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;