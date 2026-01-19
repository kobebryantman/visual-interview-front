import { createRouter, createWebHistory } from "vue-router";
import {
  HomeView,
  TestView,
  LoginView,
  RegisterView,
  LayoutView,
  UserView,
  ProfileView,
  RecordView,
  InterviewView,
  FeedBackView,
  QuestionsView,
  FavoriteQuestionView,
  PractQuesHistoryView,
  JianliModuleView,
  JianliHistoryView,
  JianliProgressView,
  DeepInterviewView,
  ResumeGeneraterView,
  CummunityLayout,
} from "@/views/index";

import { ResumeVue, ResumeModuleVue } from "@/components/Resume/ResumeGenerater/index";
import { ControlResume } from "@/components/index";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: HomeView,
      /**
       * @param to  the destnation router
       * @param from source router
       * @params next (可选参数，新版本用return代替ne系统（）)
       * @returns
       */
      // beforeEnter: (to, from, next) => {
      //   next("/login");
      // },
      // beforeEnter:(to)=>{
      //   return "/login"
      // }
    },
    // { path: "/", component: TestView },
    { path: "/test", component: TestView },
    { path: "/te", component: ResumeVue },
    { path: "/login", component: LoginView },
    { path: "/register", component: RegisterView },
    {
      path: "/layout",
      component: LayoutView, // ✅ 所有下面的子路由，都会在这个主布局中显示
      redirect: "/dashboard", // 默认跳转到首页
      children: [
        { path: "/profile", component: ProfileView },
        { path: "/dashboard", component: UserView },
        { path: "/records", component: RecordView },
        { path: "/feedback", component: FeedBackView },
        { path: "/ai-interview/mock", component: InterviewView },
        { path: "/learning/questions", component: QuestionsView },
        { path: "/learning/shoucang", component: FavoriteQuestionView },
        { path: "/learning/practqueshistory", component: PractQuesHistoryView },
        { path: "/resume/templates", component: JianliModuleView },
        { path: "/resume/history", component: JianliHistoryView },
        { path: "/resume/help", component: JianliProgressView },
        { path: "/resume/generater", component: ResumeGeneraterView },
        { path: "/resume/control", component: ControlResume },
        { path: "/ai-interview/deepmock", component: DeepInterviewView },
      ],
    },
    { path: "/community", component: CummunityLayout,
      children: [
        { path: "/community/question", component: QuestionsView },
      ]
     },
  ],
});

export default router;
