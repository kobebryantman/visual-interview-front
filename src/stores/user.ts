import { defineStore } from "pinia";

export interface userDataType {
  id: number;
  email: string;
  nickname: string | null;
  bio: string | null;
  avatar_url: string;
  role: string;
  is_verified: boolean;
}

export interface UserStateType {
  isLoggedIn: boolean;
  user: userDataType | null; // 可以是用户对象，也可以是 null（未登录）
   token: string|null;
}

export const useUserStore = defineStore("user", {
  state: (): UserStateType => ({
    isLoggedIn: false,
    user: null, // 可以放用户信息，如 { name: 'Tom', id: 1 }
    token: null
  }),
  actions: {
    login(userData: userDataType, token:string) {
      this.isLoggedIn = true;
      this.user = userData;
      this.token = token
      // 通常这里还会保存 token 到 localStorage
      localStorage.setItem("token", this.token);
    },
    logout() {
      this.isLoggedIn = false;
      this.user = null;
      localStorage.removeItem("token");
    },
    checkLoginStatus() {
      const token = localStorage.getItem("token");
      // 简单判断是否有 token，实际项目应该验证 token 是否有效
      if (token) {
        this.isLoggedIn = true;
        // 你可以根据 token 获取用户信息并设置 this.user
      } else {
        this.isLoggedIn = false;
      }
    },
  },
  persist: {
    key: "user-store",
    storage: localStorage,
    omit: [],
  }
});
