import { createRouter, createWebHistory } from "vue-router";
import { useUserStore } from "@/stores/api";
import {
  HomeView,
  TestView,
  LoginView,
  RegisterView,
  LayoutView,
  UserView,
  ProfileView,
  PersonalInfoView,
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
  DeepInterviewEntryView,
  ResumeGeneraterView,
  CummunityLayout,
  AdminLayoutView,
  AdminDashboardView,
  UserManagementView,
  QuestionManagementView,
  ResumeTemplateManagementView,
  UploadQuestionView,
  EditQuestionView,
  InterviewDetailView,
  SolveQuestionView,
  RecordDetailView,
  DifyChatView,
  AboutView,
  ContactView
} from "@/views/index";

import {AIInterviewerChatVue } from "@/components/index"
import {AIInterviewerIllustrationVue} from "@/components/index"
import {SmartResumeIllustrationVue} from "@/components/index"

// 面试系统视图
import InterviewLayout from "@/views/interview/InterviewLayout.vue";
import InterviewDashboard from "@/views/interview/Dashboard.vue";
import InterviewRoom from "@/views/interview/InterviewRoom.vue";
import RoomManagerPage from "@/views/interview/RoomManagerPage.vue";
import ScheduleInterview from "@/views/interview/ScheduleInterview.vue";
import { ControlResume } from "@/components/index";

import StatsOverview from "@/views/personal/StatsOverview.vue";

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
    { path: "/login", component: LoginView },
    { path: "/register", component: RegisterView },
    { path: "/about", component: AboutView },
    { path: "/contact", component: ContactView },
    { path: "/profile", component: ProfileView },
    {
      path: "/layout",
      component: LayoutView, // ✅ 所有下面的子路由，都会在这个主布局中显示
      redirect: "/dashboard", // 默认跳转到首页
      children: [
        { path: "/dashboard", component: UserView },
        { path: "/stats/overview", component: StatsOverview },
        { path: "/profile", component: ProfileView },
        { path: "/personal-info", component: PersonalInfoView },
        { path: "/feedback", component: FeedBackView },
        { path: "/ai-interview/mock", component: InterviewView },
        { path: "/learning/questions", component: QuestionsView },
        { path: "/learning/shoucang", component: FavoriteQuestionView },
        { path: "/learning/practqueshistory", component: PractQuesHistoryView },
        { path: "/solve/:id", component: SolveQuestionView },
        { path: "/record/:id/detail/:recordId", component: RecordDetailView },
        { path: "/resume/:id/detail", component: RecordDetailView },
        { path: "/resume/templates", component: JianliModuleView },
        { path: "/resume/history", component: JianliHistoryView },
        { path: "/resume/help", component: JianliProgressView },
        { path: "/resume/generator", component: ResumeGeneraterView, alias: "/resume/generater" },
        { path: "/resume/control", component: ControlResume },
        { path: "/ai-interview/deepmock", component: DeepInterviewEntryView },
        { path: "/ai-interview/deepmock/room", component: DeepInterviewView },
        { path: "/record", component: RecordView },
        { path: "/record/:id", component: InterviewDetailView },
        { path: "/dify-chat", component: DifyChatView },
      ],
    },
    {
      path: "/community",
      component: CummunityLayout,
      redirect: "/community/posts",
      children: [
        { path: "posts", component: () => import("@/views/community/PostList.vue") },
        { path: "my-posts", component: () => import("@/views/community/MyPosts.vue") },
        { path: "post/:id", component: () => import("@/views/community/PostDetail.vue") },
        { path: "topic/:title", component: () => import("@/views/community/TopicDetail.vue") },
      ]
    },
    {
      path: "/admin",
      component: AdminLayoutView,
      redirect: "/admin/dashboard",
      children: [
        { path: "/admin/dashboard", component: AdminDashboardView },
        { path: "/admin/users", component: UserManagementView },
        { path: "/admin/questions", component: QuestionManagementView },
        { path: "/admin/questions/upload", component: UploadQuestionView },
        { path: "/admin/questions/edit/:id", component: EditQuestionView },
        { path: "/admin/resume-templates", component: ResumeTemplateManagementView },
      ],
    },
    // 面试系统路由
    {
      path: "/interview",
      component: InterviewLayout,
      redirect: "/interview/room-manager",
      children: [
        { path: "room-manager", component: RoomManagerPage },
        { path: "dashboard", component: InterviewDashboard },
        { path: "schedule", component: ScheduleInterview },
        { path: "room/:id", component: InterviewRoom },
      ],
    },
    { path:"/a",  component: AIInterviewerChatVue},
    { path:"/b",  component: AIInterviewerIllustrationVue},
    { path:"/c",  component: SmartResumeIllustrationVue}
  ],
});

router.beforeEach((to, from, next) => {
  const userStore = useUserStore();
  
  const publicRoutes = ['/', '/login', '/register', '/test'];
  const isPublicRoute = publicRoutes.includes(to.path);
  
  if (!isPublicRoute && !userStore.isLoggedIn) {
    userStore.checkLoginStatus();
    if (!userStore.isLoggedIn) {
      next('/login');
      return;
    }
  }
  
  next();
});

router.afterEach((to, from) => {
  const userStore = useUserStore();
  
  if (userStore.isLoggedIn && userStore.user) {
    if (userStore.user.role === 'admin' && to.path === '/layout') {
      window.location.href = '/admin/dashboard';
    }
  }
});

export default router;
