# 分类英语单词跟读（category-word-repeat）

面向小学生的分类英语单词跟读测试网页，用于验证家长与孩子是否愿意使用并按分类完成跟读。

## 功能概览

- 3 个主题分类：水果、动物、交通工具（每类 8 词，共 24 词）
- 看图、听原音、本地录音、本地回放
- 听原音与录音完全独立，无强制步骤
- 匿名行为统计（可选 Supabase）
- 完成后跳转外部报名链接

## 本地开发

```bash
cd category-word-repeat
npm install
cp .env.example .env.local
npm run generate:assets
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000)

## 环境变量

| 变量 | 说明 |
|---|---|
| `NEXT_PUBLIC_APP_NAME` | 页面标题 |
| `NEXT_PUBLIC_SIGNUP_URL` | 报名外链 |
| `ANALYTICS_ENABLED` | `false` 时关闭统计 |
| `SUPABASE_URL` | Supabase 项目地址 |
| `SUPABASE_SERVICE_ROLE_KEY` | 服务端写入密钥（勿暴露到客户端） |

本地开发可将 `ANALYTICS_ENABLED=false`，无需 Supabase。

## 常用命令

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
npm run check
```

## Supabase 迁移

在 Supabase SQL Editor 或 CLI 中执行：

`supabase/migrations/202607180001_learning_events.sql`

分析查询见 `supabase/queries/`。

## 部署（Vercel）

1. 导入 Git 仓库
2. 设置环境变量（生产环境需 Supabase 或 `ANALYTICS_ENABLED=false`）
3. 部署后使用 HTTPS 链接进行真机测试

## 真机验收清单

| 设备 | 浏览器/入口 | 必测项 |
|---|---|---|
| iPhone | 微信内置浏览器 | 页面、播放、权限、录音、回放 |
| iPhone | Safari | 页面、播放、权限、录音、回放 |
| 安卓 | 微信内置浏览器 | 页面、播放、权限、录音、回放 |
| 安卓 | Chrome | 页面、播放、权限、录音、回放 |
| Windows | Chrome / Edge | 基础回归 |

每台设备检查：麦克风权限、拒绝权限后可用性、8 词连续切换、来源参数 `?source=wechat_a`、完成页报名按钮。

## 内容替换

1. 替换 `public/images/` 与 `public/audio/` 下占位资源
2. 如需改词库，编辑 `src/content/categories.ts`
3. 运行 `npm test` 验证内容完整性

## 隐私

录音仅保存在当前设备内存，不上传。详见 `/privacy`。
