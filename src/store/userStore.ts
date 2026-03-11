import { create } from 'zustand';
import request from '../utils/request';
import { setToken, removeToken } from '../utils/auth';

interface User {
  id: number;
  username: string;
  userType: string;
  realName: string;
}

interface UserState {
  user: User | null;
  token: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  login: async (username, password) => {
    const res = await request.post('/api/auth/login', { username, password });
    setToken(res.data.token);
    set({ token: res.data.token, user: res.data.userInfo });
  },
  logout: () => {
    removeToken();
    set({ user: null, token: null });
  },
  setUser: (user) => set({ user }),
}));
