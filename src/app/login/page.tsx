"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/api";

export default function LoginPage() {
  const [phoneNumber, setPhoneNumber] = useState("+989167652024");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const cleanPhone = phoneNumber.replace("+", "");
      const countryCode = cleanPhone.substring(0, 2);
      const localPhone = cleanPhone.substring(2);

      await api.login({
        country_code: countryCode,
        local_phone: localPhone,
        language: "Persian",
      });

      login(phoneNumber);

      router.push("/verify");
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطا در ارسال درخواست");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            AI Support, Anytime
          </h1>
          <p className="text-gray-600">Quick answers to your questions</p>
        </div>

        <div className="bg-white rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 text-center">
            Sign up
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700 mb-2 text-left"
              >
                Enter Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A79BF2] focus:border-transparent text-black placeholder-[#A5A5A5]"
                placeholder="+989167652024"
                required
              />
            </div>

            {error && (
              <div className="text-red-600 text-sm text-center">{error}</div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#A79BF2] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#9a8de8] focus:ring-2 focus:ring-[#A79BF2] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? "در حال ارسال..." : "Get Code"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
