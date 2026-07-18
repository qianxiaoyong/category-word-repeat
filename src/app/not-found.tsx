import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-full max-w-lg flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-slate-900">页面不存在</h1>
      <Link
        href="/"
        className="mt-6 min-h-[48px] rounded-xl bg-blue-500 px-6 py-3 text-lg font-semibold text-white"
      >
        返回首页
      </Link>
    </main>
  );
}
