interface PracticeProgressProps {

  current: number;

  total: number;

  accentColor?: string;

}



export function PracticeProgress({

  current,

  total,

  accentColor = "#3B82F6",

}: PracticeProgressProps) {

  const progressPercent = total > 0 ? (current / total) * 100 : 0;



  return (

    <div className="w-full shrink-0 space-y-1.5">

      <div className="flex items-center justify-between text-xs font-medium text-slate-500">

        <span>学习进度</span>

        <span>

          {current}/{total}

        </span>

      </div>

      <div className="h-2 overflow-hidden rounded-full bg-white/80 ring-1 ring-slate-200/80">

        <div

          className="h-full rounded-full transition-all duration-300 ease-out"

          style={{

            width: `${progressPercent}%`,

            backgroundColor: accentColor,

          }}

        />

      </div>

    </div>

  );

}


