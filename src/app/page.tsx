"use client";

import { CategoryGrid } from "@/components/category-grid";
import { AppFooter } from "@/components/app-footer";
import { PageViewTracker } from "@/components/page-view-tracker";
import { getEnabledCategories } from "@/content/categories";
import { clientConfig } from "@/lib/client-config";

export default function HomePage() {
  const categories = getEnabledCategories();

  return (
    <main className="mobile-shell mx-auto flex w-full max-w-md flex-col px-4 py-4">
      <PageViewTracker pagePath="/" />
      <header className="shrink-0 pb-3 pt-1 text-center">
        <p className="text-2xl" aria-hidden="true">
          🎤
        </p>
        <h1 className="text-xl font-bold tracking-tight text-slate-900">
          {clientConfig.appName}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          选一个分类，看图、听词、开口读
        </p>
      </header>

      <CategoryGrid categories={categories} />

      <AppFooter />
    </main>
  );
}
