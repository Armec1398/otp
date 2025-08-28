"use client";

import { useState, useEffect } from "react";

interface StatusData {
  success: boolean;
  message: string;
  data?: any;
  status?: number;
  error?: string;
}

export default function StatusPage() {
  const [status, setStatus] = useState<StatusData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const response = await fetch("/api/test");
        const data = await response.json();
        setStatus(data);
      } catch (error) {
        setStatus({
          success: false,
          message: "خطا در بررسی وضعیت",
          error: error instanceof Error ? error.message : "Unknown error",
        });
      } finally {
        setLoading(false);
      }
    };

    checkStatus();
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center px-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          وضعیت سیستم
        </h1>

        {loading ? (
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#A79BF2] mx-auto"></div>
            <p className="mt-4 text-gray-600">در حال بررسی وضعیت...</p>
          </div>
        ) : status ? (
          <div className="bg-white rounded-lg p-6 border">
            <div
              className={`text-center mb-4 ${
                status.success ? "text-green-600" : "text-red-600"
              }`}
            >
              <div
                className={`w-16 h-16 rounded-full mx-auto mb-2 flex items-center justify-center ${
                  status.success ? "bg-green-100" : "bg-red-100"
                }`}
              >
                {status.success ? "✓" : "✗"}
              </div>
              <h2 className="text-xl font-semibold">{status.message}</h2>
            </div>

            {status.data && (
              <div className="mt-4 p-3 bg-gray-50 rounded">
                <h3 className="font-semibold mb-2">پاسخ سرور:</h3>
                <pre className="text-sm text-gray-700 overflow-auto">
                  {JSON.stringify(status.data, null, 2)}
                </pre>
              </div>
            )}

            {status.error && (
              <div className="mt-4 p-3 bg-red-50 rounded">
                <h3 className="font-semibold mb-2 text-red-700">خطا:</h3>
                <p className="text-sm text-red-600">{status.error}</p>
              </div>
            )}

            {status.status && (
              <div className="mt-4 text-center">
                <span className="text-sm text-gray-500">
                  کد وضعیت: {status.status}
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center text-gray-600">
            اطلاعات وضعیت در دسترس نیست
          </div>
        )}

        <div className="mt-8 text-center">
          <a href="/" className="text-[#A79BF2] hover:text-[#9a8de8] underline">
            بازگشت به صفحه اصلی
          </a>
        </div>
      </div>
    </div>
  );
}
