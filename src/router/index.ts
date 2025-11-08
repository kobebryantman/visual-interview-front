import { createRouter, createWebHistory } from 'vue-router'
import { HomeView} from "@/views/index"
import { TestView } from "@/views/index"
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path:"/",component:HomeView},
    {path:"/test",component:TestView},
  ],
})

export default router
