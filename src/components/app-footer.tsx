import Link from "next/link";



interface AppFooterProps {

  compact?: boolean;

}



export function AppFooter({ compact = false }: AppFooterProps) {

  if (compact) {

    return (

      <footer className="shrink-0 py-1 text-center text-[10px] leading-tight text-slate-400">

        <span>录音仅保存在本机</span>

        <span className="mx-1">·</span>

        <Link href="/privacy" className="underline underline-offset-2">

          隐私说明

        </Link>

      </footer>

    );

  }



  return (

    <footer className="shrink-0 py-2 text-center text-[11px] text-slate-400">

      <p>录音仅保存在当前设备，不会上传</p>

      <Link

        href="/privacy"

        className="mt-0.5 inline-block underline underline-offset-2"

      >

        隐私说明

      </Link>

    </footer>

  );

}


