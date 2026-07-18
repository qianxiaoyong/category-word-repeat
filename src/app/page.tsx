"use client";

import { CategoryGrid } from "@/components/category-grid";
import { AppFooter } from "@/components/app-footer";
import { PageViewTracker } from "@/components/page-view-tracker";
import { getEnabledCategories } from "@/content/categories";
import { clientConfig } from "@/lib/client-config";

export default function HomePage() {
  const categories = getEnabledCategories();

  return (
    <main className="mobile-shell mx-auto flex w-full max-w-md flex-col px-3 py-3">
      <PageViewTracker pagePath="/" />
      <header className="shrink-0 pb-2 pt-1 text-center">
        <h1 className="text-xl font-bold tracking-tight text-slate-900">
          {clientConfig.appName}
        </h1>
        <p className="mt-0.5 text-xs text-slate-500">
          选一个分类，看图、听词、开口读
        </p>
      </header>

      <CategoryGrid categories={categories} />

      <AppFooter />
    </main>
  );
}
