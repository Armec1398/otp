"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function Home() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/home");
    } else {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#A79BF2]/10 to-white">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#A79BF2] mx-auto mb-4"></div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          سیستم لاگین با شماره موبایل
        </h1>
        <p className="text-gray-600 mb-6">
          در حال بارگذاری و بررسی وضعیت احراز هویت...
        </p>

        <div className="space-y-2 text-sm text-gray-500">
          <p>• بررسی توکن‌های موجود</p>
          <p>• هدایت به صفحه مناسب</p>
          <p>• آماده‌سازی سیستم</p>
        </div>
      </div>
    </div>
  );
}
