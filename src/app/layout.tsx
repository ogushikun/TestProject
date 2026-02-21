import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "東京カフェマップ",
  description: "東京の人気カフェ100選をGoogleマップで探せるアプリ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="h-screen overflow-hidden">{children}</body>
    </html>
  );
}
