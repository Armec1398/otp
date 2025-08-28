"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/api";

export default function VerifyPage() {
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState(85);
  const { userPhone, setTokens } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  useEffect(() => {
    if (!userPhone) {
      router.push("/login");
    }
  }, [userPhone, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      if (!userPhone) {
        throw new Error("شماره تلفن یافت نشد");
      }

      const cleanPhone = userPhone.replace("+", "");
      const countryCode = cleanPhone.substring(0, 2);
      const localPhone = cleanPhone.substring(2);

      const response = await api.verify({
        country_code: countryCode,
        local_phone: localPhone,
        one_time_pass: otp,
      });

      setTokens(response.access_token, response.refresh_token);

      router.push("/home");
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطا در تأیید کد");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (timeLeft > 0) return;

    setIsLoading(true);
    setError("");

    try {
      if (!userPhone) {
        throw new Error("شماره تلفن یافت نشد");
      }

      const cleanPhone = userPhone.replace("+", "");
      const countryCode = cleanPhone.substring(0, 2);
      const localPhone = cleanPhone.substring(2);

      await api.login({
        country_code: countryCode,
        local_phone: localPhone,
        language: "Persian",
      });

      setTimeLeft(85);
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطا در ارسال مجدد کد");
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  };

  if (!userPhone) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Connect with Moms
          </h1>
          <p className="text-gray-600">Share and learn with others</p>
        </div>

        <div className="bg-white rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">
            Sign up
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="otp"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Enter Code
              </label>
              <input
                type="text"
                id="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A79BF2] focus:border-transparent text-center text-lg tracking-widest text-black placeholder-[#A5A5A5]"
                placeholder="00000"
                maxLength={5}
                required
              />
            </div>

            <div className="flex justify-between items-center text-sm">
              <button
                type="button"
                onClick={handleResendCode}
                disabled={timeLeft > 0 || isLoading}
                className="text-[#d9d9d9] hover:text-[#c9c9c9] disabled:text-gray-400 disabled:cursor-not-allowed"
              >
                Send a code again
              </button>
              <span className="text-[#A5A5A5] font-mono">
                {formatTime(timeLeft)}
              </span>
            </div>

            {error && (
              <div className="text-red-600 text-sm text-center">{error}</div>
            )}

            <button
              type="submit"
              disabled={isLoading || otp.length !== 5}
              className="w-full bg-[#A79BF2] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#9a8de8] focus:ring-2 focus:ring-[#A79BF2] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? "در حال بررسی..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
