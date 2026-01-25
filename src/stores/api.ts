import { defineStore } from "pinia";

export interface userDataType {
  id: number;
  email: string;
  role: string;
  is_verified: boolean;
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  created_at: string;
}

export interface UserStateType {
  isLoggedIn: boolean;
  user: userDataType | null;
  token: string | null;
}

export const useUserStore = defineStore("user", {
  state: (): UserStateType => ({
    isLoggedIn: false,
    user: null,
    token: null
  }),
  actions: {
    login(userData: userDataType, token: string) {
      this.isLoggedIn = true;
      this.user = userData;
      this.token = token;
      localStorage.setItem("token", this.token);
    },
    logout() {
      this.isLoggedIn = false;
      this.user = null;
      this.token = null;
      localStorage.removeItem("token");
    },
    checkLoginStatus() {
      const token = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user-store");
      
      if (token && storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          this.isLoggedIn = true;
          this.token = token;
          this.user = parsedUser.user || null;
        } catch (error) {
          console.error('Failed to parse user data:', error);
          this.isLoggedIn = false;
          this.user = null;
          this.token = null;
        }
      } else {
        this.isLoggedIn = false;
        this.user = null;
        this.token = null;
      }
    },
    updateUser(userData: Partial<userDataType>) {
      if (this.user) {
        this.user = { ...this.user, ...userData };
      }
    }
  },
  persist: {
    key: "user-store",
    storage: localStorage,
    omit: []
  }
});
