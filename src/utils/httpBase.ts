// src/api/HttpClient.ts
import axios,{ type AxiosInstance,type  AxiosRequestConfig } from "axios";

export interface HttpClientOptions {
  baseURL?: string;
  timeout?: number;
  getToken?: () => string | null;  // 动态获取 token 的函数
}

export default class HttpClient {
  instance: AxiosInstance;
  getToken?: () => string | null;

  constructor(options: HttpClientOptions = {}) {
    this.getToken = options.getToken;

    this.instance = axios.create({
      baseURL: options.baseURL || "",
      timeout: options.timeout || 10000,
    });

    // 请求拦截器
    this.instance.interceptors.request.use(
      (config) => {
        if (this.getToken) {
          const token = this.getToken();
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // 响应拦截器
    this.instance.interceptors.response.use(
      (res) => res,
      (err) => {
        const status = err.response?.status;

        if (status === 401) {
          // token 失效
          console.log('401 Unauthorized - Token may be expired or invalid');
          // 暂时注释掉自动跳转，以便查看错误日志
          // localStorage.removeItem("token");
          // window.location.href = "/login";
        }

        return Promise.reject(err.response?.data || err);
      }
    );
  }

  // 封装 get/post...
  get<T = any>(url: string, config?: AxiosRequestConfig) {
    return this.instance.get<T>(url, config);
  }

  post<T = any>(url: string, data?: any, config?: AxiosRequestConfig) {
    return this.instance.post<T>(url, data, config);
  }

  put<T = any>(url: string, data?: any, config?: AxiosRequestConfig) {
    return this.instance.put<T>(url, data, config);
  }

  delete<T = any>(url: string, config?: AxiosRequestConfig) {
    return this.instance.delete<T>(url, config);
  }
}
