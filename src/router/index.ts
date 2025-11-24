import { createRouter, createWebHistory } from "vue-router";
import { HomeView, TestView, LoginView, RegisterView, LayoutView, UserView, ProfileView } from "@/views/index";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: HomeView },
    { path: "/test", component: TestView },
    { path: "/login", component: LoginView },
    { path: "/register", component: RegisterView },
    { path: "/layout",
      component: LayoutView, // ✅ 所有下面的子路由，都会在这个主布局中显示
      redirect: "/dashboard", // 默认跳转到首页
      children: [
        { path: "/profile", component: ProfileView },
        { path: "/dashboard", component: ProfileView },
      ],
    },
    { path: "/ai-interview/mock", component: TestView },
  ],
});

export default router;
