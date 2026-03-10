import { create } from "zustand";
import { User } from "../api";

type AuthStore = {
  isAuthenticated: boolean;
  user: User | null;
  setUser: (user: User) => void;
  logout: () => void;
};
export const useAuthStore = create<AuthStore>((set) => ({
  isAuthenticated: false,
  user: null,
  setUser: (user: User) => {
    set(() => ({ user, isAuthenticated: true }));
  },
  logout: () => {
    set(() => ({ user: null, isAuthenticated: false }));
  },
}));
