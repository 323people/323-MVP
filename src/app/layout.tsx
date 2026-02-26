import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#FF6B35",
};

export const metadata: Metadata = {
  title: {
    default: "323 - AI 맞춤 건강 관리",
    template: "%s | 323",
  },
  description:
    "160만 유튜버 이지은 코치의 AI 맞춤 식단 & 운동 추천. 3주 동안, 하루 20분, 3가지 변화.",
  keywords: [
    "다이어트",
    "홈트레이닝",
    "AI 식단",
    "운동 추천",
    "이지은 다이어트",
    "323",
  ],
  openGraph: {
    title: "323 - AI 맞춤 건강 관리",
    description: "160만 유튜버 이지은 코치의 AI 맞춤 식단 & 운동 추천",
    type: "website",
    locale: "ko_KR",
    siteName: "323 by 이지은 다이어트",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${notoSansKR.variable} font-sans antialiased`}>
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
