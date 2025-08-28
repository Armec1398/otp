"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          خطایی رخ داده است
        </h1>

        <p className="text-gray-600 mb-8">
          متأسفانه مشکلی در بارگذاری صفحه پیش آمده است. لطفاً دوباره تلاش کنید.
        </p>

        <div className="space-y-4">
          <button
            onClick={reset}
            className="w-full bg-[#A79BF2] text-white py-3 px-6 rounded-lg font-medium hover:bg-[#9a8de8] transition-colors"
          >
            تلاش مجدد
          </button>

          <a
            href="/"
            className="block text-center text-[#A79BF2] hover:text-[#9a8de8] underline"
          >
            بازگشت به صفحه اصلی
          </a>
        </div>

        {process.env.NODE_ENV === "development" && (
          <details className="mt-8 text-left">
            <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700">
              جزئیات خطا (فقط در حالت توسعه)
            </summary>
            <pre className="mt-2 p-4 bg-gray-100 rounded text-xs text-gray-700 overflow-auto">
              {error.message}
            </pre>
          </details>
        )}
      </div>
    </div>
  );
}
