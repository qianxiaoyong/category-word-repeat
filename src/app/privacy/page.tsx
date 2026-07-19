export default function PrivacyPage() {
  return (
    <main className="mobile-shell overflow-y-auto px-4 py-4">
      <h1 className="text-lg font-bold text-slate-900">隐私说明</h1>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700">
        <p>
          本网页会在用户主动点击「开始录音」后请求麦克风权限。录音仅用于当前设备本地回放，不会上传服务器。
        </p>
        <p>
          离开页面或切换单词后，录音可能被清除。网页会记录匿名使用行为，例如选择分类、播放原音和点击录音。
        </p>
        <p>
          匿名统计不包含孩子姓名、手机号和录音内容。浏览器会在本机保存一个匿名访客编号，用于估算独立访问人数；清除网页缓存后会被视为新的访客。如不允许麦克风权限，仍可浏览单词和播放原音。
        </p>
      </div>
    </main>
  );
}
