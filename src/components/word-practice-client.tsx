"use client";



import dynamic from "next/dynamic";

import type { WordCategory } from "@/types/content";



const WordPractice = dynamic(

  () => import("./word-practice").then((mod) => mod.WordPractice),

  {

    ssr: false,

    loading: () => (

      <div className="flex h-full items-center justify-center text-sm text-slate-400">

        加载中…

      </div>

    ),

  }

);



interface WordPracticeClientProps {

  category: WordCategory;

  initialWordIndex?: number;

  initialComplete?: boolean;

}



export function WordPracticeClient(props: WordPracticeClientProps) {

  return (

    <div className="h-full">

      <WordPractice {...props} />

    </div>

  );

}


