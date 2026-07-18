import Link from "next/link";

export default function CategoryNotFound() {
  return (
    <main className="mx-auto flex min-h-full max-w-lg flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-slate-900">分类不存在</h1>
      <p className="mt-2 text-slate-600">请返回首页选择一个分类开始学习。</p>
      <Link
        href="/"
        className="mt-6 min-h-[48px] rounded-xl bg-blue-500 px-6 py-3 text-lg font-semibold text-white"
      >
        返回首页
      </Link>
    </main>
  );
}
