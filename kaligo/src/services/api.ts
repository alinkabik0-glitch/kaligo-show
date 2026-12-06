import type { ShowItem } from '../types';

const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '');
const API_URL = `${BASE_URL}/api`;

export interface CostumeItem {
  id: string;
  title: string;
  theme: string;
  description: string;
  hourlyRate: number;
  availableCount: number;
  imageUrl: string;
}

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  role: 'CLIENT' | 'ARTIST' | 'ADMIN';
}

export const showsApi = {
  async getAllShows(): Promise<ShowItem[]> {
    const res = await fetch(`${API_URL}/shows`);
    if (!res.ok) throw new Error('Ошибка загрузки каталога шоу');
    return res.json();
  },

  async getShowById(id: string): Promise<ShowItem | undefined> {
    const res = await fetch(`${API_URL}/shows/${id}`);
    if (!res.ok) throw new Error('Номер не найден');
    return res.json();
  },

  async createShow(showData: Record<string, unknown>): Promise<ShowItem> {
    const res = await fetch(`${API_URL}/shows`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(showData),
    });
    if (!res.ok) throw new Error('Ошибка добавления номера');
    return res.json();
  },

  async updateShow(id: string, showData: Record<string, unknown>): Promise<ShowItem> {
    const res = await fetch(`${API_URL}/shows/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(showData),
    });
    if (!res.ok) throw new Error('Ошибка обновления номера');
    return res.json();
  },

  async deleteShow(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/shows/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Ошибка удаления номера');
  },

  async getCostumes(): Promise<CostumeItem[]> {
    const res = await fetch(`${API_URL}/costumes`);
    if (!res.ok) throw new Error('Ошибка загрузки welcome-зон');
    return res.json();
  },

  async createCostume(data: Record<string, unknown>): Promise<CostumeItem> {
    const res = await fetch(`${API_URL}/costumes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Ошибка добавления welcome-зоны');
    return res.json();
  },

  async updateCostume(id: string, data: Record<string, unknown>): Promise<CostumeItem> {
    const res = await fetch(`${API_URL}/costumes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Ошибка обновления welcome-зоны');
    return res.json();
  },

  async deleteCostume(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/costumes/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Ошибка удаления welcome-зоны');
  },

  async getOrders(clientId?: string): Promise<any[]> {
    const url = clientId ? `${API_URL}/orders?clientId=${clientId}` : `${API_URL}/orders`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Ошибка загрузки заказов');
    return res.json();
  },

  async createOrder(orderData: Record<string, unknown>): Promise<{ success: boolean; orderId: string }> {
    const res = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Не удалось отправить заявку');
    return data;
  },

  async updateOrderStatus(orderId: string, status: 'NEW' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED') {
    const res = await fetch(`${API_URL}/orders/${orderId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) throw new Error('Не удалось обновить статус');
    return res.json();
  },

  async deleteOrder(orderId: string): Promise<void> {
    const res = await fetch(`${API_URL}/orders/${orderId}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Не удалось удалить заказ');
  },

  async getSchedules(artistId?: string): Promise<any[]> {
    const url = artistId ? `${API_URL}/schedules?artistId=${artistId}` : `${API_URL}/schedules`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Ошибка загрузки расписания');
    return res.json();
  },

  async createSchedule(data: Record<string, unknown>) {
    const res = await fetch(`${API_URL}/schedules`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Ошибка назначения расписания');
    return res.json();
  },

  async getArtists(): Promise<any[]> {
    const res = await fetch(`${API_URL}/users/artists`);
    if (!res.ok) throw new Error('Ошибка загрузки артистов');
    return res.json();
  },

  async createArtist(data: { email: string; password: string; fullName: string; phone: string }) {
    const res = await fetch(`${API_URL}/users/artist`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Ошибка создания артиста');
    return json;
  },

  async getReviews(): Promise<any[]> {
    const res = await fetch(`${API_URL}/reviews`);
    if (!res.ok) throw new Error('Ошибка загрузки отзывов');
    return res.json();
  },

  async createReview(reviewData: { author: string; eventTitle: string; rating: number; text: string }) {
    const res = await fetch(`${API_URL}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reviewData),
    });
    if (!res.ok) throw new Error('Ошибка отправки отзыва');
    return res.json();
  },

  async deleteReview(reviewId: string): Promise<void> {
    const res = await fetch(`${API_URL}/reviews/${reviewId}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Ошибка удаления отзыва');
  },

  async login(email: string, password: string): Promise<{ token: string; user: AuthUser }> {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Ошибка входа');
    return data;
  },

  async register(payload: { email: string; password: string; fullName: string; phone: string }): Promise<{ token: string; user: AuthUser }> {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Ошибка регистрации');
    return data;
  },
};