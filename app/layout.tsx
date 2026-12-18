import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BTM 빌딩 | 부산 동래 복합공간",
  description:
    "부산 동래구 여고로51번길 12, BTM 빌딩의 건물 소개와 층별 입점 정보를 확인하세요.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
