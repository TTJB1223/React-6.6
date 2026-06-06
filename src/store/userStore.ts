import { create } from 'zustand';

interface UserState {
  token: string | null;
  userInfo: any;
  setToken: (token: string) => void;
  clearToken: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  token: localStorage.getItem('token') || null,
  userInfo: null,
  setToken: (token) => {
    localStorage.setItem('token', token);
    set({ token });
  },
  clearToken: () => {
    localStorage.removeItem('token');
    set({ token: null, userInfo: null });
  },
}));
