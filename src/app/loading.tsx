export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#A79BF2] mx-auto mb-6"></div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          در حال بارگذاری...
        </h1>
        <p className="text-gray-600 mb-8">لطفاً صبر کنید</p>

        <div className="flex justify-center space-x-2">
          <div className="w-2 h-2 bg-[#A79BF2] rounded-full animate-bounce"></div>
          <div
            className="w-2 h-2 bg-[#A79BF2] rounded-full animate-bounce"
            style={{ animationDelay: "0.1s" }}
          ></div>
          <div
            className="w-2 h-2 bg-[#A79BF2] rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></div>
        </div>
      </div>
    </div>
  );
}
