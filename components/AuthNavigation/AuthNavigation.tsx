"use client";

import { logout } from "@/lib/clientApi";
import { useAuthStore } from "@/lib/stores/authStore";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

const AuthNavigation = () => {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();
  // Отримуємо метод очищення глобального стану
  const clearIsAuthenticated = useAuthStore((state) => state.logout);

  const handleLogaut = async () => {
    // Викликаємо logout
    await logout();
    // Чистимо глобальний стан
    clearIsAuthenticated();
    // Виконуємо навігацію на сторінку авторизації
    router.push("/sign-in");
  };

  // Якщо є сесія - відображаємо кнопку Logout та інформацію про користувача
  // інакше - лінки для авторизації
  return isAuthenticated ? (
    <>
      <li>
        <Link href="/profile">Profile</Link>
      </li>
      <li>
        <Link href="/about">About</Link>
      </li>
      <li>
        <p>{user?.email}</p>
        <button onClick={handleLogaut}>Logout</button>
      </li>
    </>
  ) : (
    <>
      <li>
        <Link href="/sign-in">Login</Link>
      </li>
      <li>
        <Link href="/sign-up">Sign up</Link>
      </li>
    </>
  );
};
export default AuthNavigation;
