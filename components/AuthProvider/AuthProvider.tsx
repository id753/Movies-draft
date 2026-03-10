"use client";

import { checkSession, getMe } from "@/lib/clientApi";
import { useAuthStore } from "@/lib/stores/authStore";
import { useEffect } from "react";

type AuthProviderProps = {
  children: React.ReactNode;
};

const AuthProvider = ({ children }: AuthProviderProps) => {
  const setUser = useAuthStore((state) => state.setUser);
  const clearIsAuthenticated = useAuthStore((state) => state.logout);
  useEffect(() => {
    const fetchUser = async () => {
      const isAuthenticated = await checkSession();
      if (isAuthenticated) {
        const user = await getMe();
        if (user) {
          setUser(user);
        } else {
          clearIsAuthenticated();
        }
      }
      fetchUser();
    };
  }, [setUser, clearIsAuthenticated]);
  return children;
};

export default AuthProvider;

/*провайдер AuthProvider, який:
•	перевіряє сесію через checkSession
•	за потреби отримує дані користувача
•	оновлює глобальний стан
•	скидає його, якщо сесія не валідна
 */
