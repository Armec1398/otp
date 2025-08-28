"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/api";

export default function HomePage() {
  const { isAuthenticated, accessToken, userPhone, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const handleLogout = async () => {
    if (!accessToken) {
      logout();
      return;
    }

    setIsLoggingOut(true);
    try {
      await api.logout(accessToken);
      logout();
    } catch (error) {
      console.error("خطا در خروج:", error);
      logout();
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center px-4">
      <div className="w-full max-w-md text-center">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">خوش آمدید!</h1>
          <p className="text-gray-600 mb-2">شما با موفقیت وارد سیستم شده‌اید</p>
          {userPhone && (
            <p className="text-sm text-gray-500">شماره تلفن: {userPhone}</p>
          )}
        </div>

        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="w-full max-w-xs bg-[#A79BF2] text-white py-3 px-6 rounded-lg font-medium hover:bg-[#9a8de8] focus:ring-2 focus:ring-[#A79BF2] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoggingOut ? "در حال خروج..." : "Logout"}
        </button>

        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            اطلاعات امنیتی
          </h3>
          <p className="text-sm text-gray-600">
            این صفحه فقط برای کاربران احراز هویت شده قابل دسترسی است. توکن شما
            در localStorage ذخیره شده و برای دسترسی به API های محافظت‌شده
            استفاده می‌شود.
          </p>
        </div>
      </div>
    </div>
  );
}
