import { api } from './api';
import type { Dish, Category } from '../types';

interface DishFilters {
  category?: string;
  featured?: boolean;
  search?: string;
}

interface ApiResponse<T> { success: boolean; data: T; }

export const dishApi = {
  getAll: async (filters: DishFilters = {}): Promise<Dish[]> => {
    const params = new URLSearchParams();
    if (filters.category) params.set('category', filters.category);
    if (filters.featured !== undefined) params.set('featured', String(filters.featured));
    if (filters.search) params.set('search', filters.search);
    const { data } = await api.get<ApiResponse<Dish[]>>(`/api/dishes?${params}`);
    return data.data;
  },

  getAllAdmin: async (filters: DishFilters = {}): Promise<Dish[]> => {
    const params = new URLSearchParams();
    if (filters.category) params.set('category', filters.category);
    if (filters.featured !== undefined) params.set('featured', String(filters.featured));
    if (filters.search) params.set('search', filters.search);
    const { data } = await api.get<ApiResponse<Dish[]>>(`/api/dishes/admin/all?${params}`);
    return data.data;
  },

  getById: async (id: string): Promise<Dish> => {
    const { data } = await api.get<ApiResponse<Dish>>(`/api/dishes/${id}`);
    return data.data;
  },

  getFeatured: async (): Promise<Dish[]> => {
    const { data } = await api.get<ApiResponse<Dish[]>>('/api/dishes/featured');
    return data.data;
  },

  create: async (formData: FormData): Promise<Dish> => {
    const { data } = await api.post<ApiResponse<Dish>>('/api/dishes', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data.data;
  },

  update: async (id: string, formData: FormData): Promise<Dish> => {
    const { data } = await api.put<ApiResponse<Dish>>(`/api/dishes/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/dishes/${id}`);
  },
};

export const categoryApi = {
  getAll: async (): Promise<Category[]> => {
    const { data } = await api.get<ApiResponse<Category[]>>('/api/categories');
    return data.data;
  },

  create: async (name: string): Promise<Category> => {
    const { data } = await api.post<ApiResponse<Category>>('/api/categories', { name });
    return data.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/categories/${id}`);
  },
};
