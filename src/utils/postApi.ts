import { api } from './user'

export interface Post {
  id: number
  user_id: number
  content: string
  category: string
  views_count: number
  likes_count: number
  comments_count: number
  is_pinned: boolean
  images?: string[]
  created_at: string
  updated_at: string
  author_name?: string
  author_avatar?: string
}

export interface PostCreate {
  content: string
  category?: string
  images?: string[]
}

export interface PostUpdate {
  content?: string
  category?: string
  images?: string[]
}

export const postApi = {
  getPosts: async (params?: { skip?: number; limit?: number; category?: string; sort_by?: 'newest' | 'popular' }) => {
    return api.get<Post[]>('/posts/', { params })
  },
  
  getPost: async (id: number) => {
    return api.get<Post>(`/posts/${id}`)
  },
  
  createPost: async (data: PostCreate) => {
    return api.post<Post>('/posts/', data)
  },
  
  updatePost: async (id: number, data: PostUpdate) => {
    return api.put<Post>(`/posts/${id}`, data)
  },
  
  deletePost: async (id: number) => {
    return api.delete(`/posts/${id}`)
  }
}
