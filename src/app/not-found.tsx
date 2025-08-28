import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          صفحه مورد نظر یافت نشد
        </h1>

        <p className="text-gray-600 mb-8">
          صفحه‌ای که به دنبال آن هستید وجود ندارد یا حذف شده است.
        </p>

        <div className="space-y-4">
          <Link
            href="/"
            className="inline-block bg-[#A79BF2] text-white py-3 px-6 rounded-lg font-medium hover:bg-[#9a8de8] transition-colors"
          >
            بازگشت به صفحه اصلی
          </Link>

          <div className="text-sm text-gray-500">
            <p className="mb-2">صفحات موجود:</p>
            <ul className="space-y-1">
              <li>
                •{" "}
                <Link href="/login" className="text-[#A79BF2] hover:underline">
                  ورود
                </Link>
              </li>
              <li>
                •{" "}
                <Link href="/status" className="text-[#A79BF2] hover:underline">
                  وضعیت سیستم
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
