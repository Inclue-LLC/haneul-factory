import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "ハヌルファクトリー | 韓国雑貨・推し活グッズのOEM製造",
  description:
    "韓国キャラクターブランド「Studio Haneul」が運営するグッズ製造サービス。スマホグリップやアクリルスタンドなど、人気の韓国雑貨を小ロット（50個〜）から製作可能。個人作家から企業IPまで200以上の製造実績。",
  keywords: "韓国雑貨, 推し活, OEM製造, スマホグリップ, アクリルスタンド, グッズ製造, 小ロット",
  openGraph: {
    title: "ハヌルファクトリー | 韓国雑貨・推し活グッズのOEM製造",
    description:
      "小ロット（50個〜）から製作可能。個人作家から企業IPまで200以上の製造実績。",
    url: "https://haneul-factory.com",
    siteName: "ハヌルファクトリー",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
