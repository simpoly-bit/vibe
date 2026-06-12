import type { Metadata } from "next";
import "./globals.css";
import { AgentationDev } from "./_components/AgentationDev";

export const metadata: Metadata = {
  title: "핏메이트 — 잘 가고 있는지 한눈에",
  description:
    "기록하는 앱 말고, 내가 잘 가고 있는지 한눈에 보여주는 다이어트 대시보드.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <body className="min-h-full flex flex-col bg-canvas text-foreground">
        {children}
        <AgentationDev />
      </body>
    </html>
  );
}
