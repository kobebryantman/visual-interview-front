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
  topics?: string[]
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

export interface Topic {
  title: string
  heat: number
  posts_count: number
}

export interface TopicStats {
  posts: number
  views: number
}

export interface RelatedPost {
  id: number
  title: string
}

export const postApi = {
  getPosts: async (params?: { skip?: number; limit?: number; category?: string; sort_by?: 'newest' | 'popular'; topic?: string }) => {
    return api.get<Post[]>('/posts/', { params })
  },

  getMyPosts: async (params?: { skip?: number; limit?: number; sort_by?: 'newest' | 'popular' }) => {
    return api.get<Post[]>('/posts/me', { params })
  },
  
  getPost: async (id: number) => {
    return api.get<Post>(`/posts/${id}`)
  },

  getPostRelatedTopics: async (id: number, params?: { limit?: number }) => {
    return api.get<Topic[]>(`/posts/${id}/related-topics`, { params })
  },

  getTopicPosts: async (title: string, params?: { skip?: number; limit?: number; sort_by?: 'newest' | 'popular' }) => {
    return api.get<Post[]>(`/topics/${encodeURIComponent(title)}/posts`, { params })
  },

  getTopicStats: async (title: string) => {
    return api.get<TopicStats>(`/topics/${encodeURIComponent(title)}/stats`)
  },

  getHotTopics: async (params?: { skip?: number; limit?: number }) => {
    return api.get<Topic[]>('/topics/hot', { params })
  },

  getRelatedTopics: async (title: string, params?: { limit?: number }) => {
    return api.get<Topic[]>(`/topics/${encodeURIComponent(title)}/related-topics`, { params })
  },

  getRelatedPosts: async (title: string, params?: { limit?: number }) => {
    return api.get<RelatedPost[]>(`/topics/${encodeURIComponent(title)}/related-posts`, { params })
  },

  getFollowedTopics: async () => {
    return api.get<Topic[]>('/topics/followed')
  },

  isTopicFollowed: async (title: string) => {
    return api.get<boolean>(`/topics/${encodeURIComponent(title)}/followed`)
  },

  followTopic: async (title: string) => {
    return api.post(`/topics/${encodeURIComponent(title)}/follow`)
  },

  unfollowTopic: async (title: string) => {
    return api.delete(`/topics/${encodeURIComponent(title)}/follow`)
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
