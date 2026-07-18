import { notFound } from "next/navigation";
import { WordPracticeClient } from "@/components/word-practice-client";
import { PageViewTracker } from "@/components/page-view-tracker";
import { getCategoryBySlug } from "@/content/categories";

interface LearnPageProps {
  params: Promise<{ categorySlug: string }>;
  searchParams: Promise<{ w?: string; complete?: string }>;
}

export default async function LearnPage({
  params,
  searchParams,
}: LearnPageProps) {
  const { categorySlug } = await params;
  const { w, complete } = await searchParams;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const parsedIndex = Number.parseInt(w ?? "0", 10);
  const initialWordIndex = Number.isNaN(parsedIndex)
    ? 0
    : Math.min(Math.max(parsedIndex, 0), category.words.length - 1);
  const initialComplete = complete === "1";

  return (
    <main className="mobile-shell mx-auto w-full max-w-md px-3 py-2">
      <PageViewTracker pagePath={`/learn/${categorySlug}`} />
      <WordPracticeClient
        category={category}
        initialWordIndex={initialWordIndex}
        initialComplete={initialComplete}
      />
    </main>
  );
}
