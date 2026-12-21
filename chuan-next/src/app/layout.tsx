import type { Metadata } from "next";
import "./globals.css";
import SiteAppearance from "@/components/SiteAppearance";
import { ToastProvider } from "@/components/ui/toast-simple";

export const metadata: Metadata = {
  title: "文件快传 | WebRTC 端到端传输工具",
  description: "基于 WebRTC 的传输工具，支持文件、文本消息、桌面共享与首次建连时的 WS 中继兜底。",
};

// 自建统计（可选）：构建时通过环境变量注入，不配置则不加载任何统计脚本。
//   NEXT_PUBLIC_ANALYTICS_SCRIPT_URL=https://stats.example.com/script.js
//   NEXT_PUBLIC_ANALYTICS_WEBSITE_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
const ANALYTICS_SCRIPT_URL = process.env.NEXT_PUBLIC_ANALYTICS_SCRIPT_URL || "";
const ANALYTICS_WEBSITE_ID = process.env.NEXT_PUBLIC_ANALYTICS_WEBSITE_ID || "";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        {ANALYTICS_SCRIPT_URL ? (
          <script
            defer
            src={ANALYTICS_SCRIPT_URL}
            {...(ANALYTICS_WEBSITE_ID ? { "data-website-id": ANALYTICS_WEBSITE_ID } : {})}
          ></script>
        ) : null}
      </head>
      <body className="antialiased font-sans">
        <ToastProvider>
          <SiteAppearance>{children}</SiteAppearance>
        </ToastProvider>
      </body>
    </html>
  );
}
