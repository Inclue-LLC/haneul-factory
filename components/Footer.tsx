import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3">ハヌルファクトリー</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              韓国キャラクターブランド「Studio Haneul」が運営する推し活・韓国雑貨のOEM製造サービス。
              小ロット50個〜対応、200以上の製造実績。
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">メニュー</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#products" className="hover:text-green-400 transition-colors">
                  製品一覧
                </Link>
              </li>
              <li>
                <Link href="/#flow" className="hover:text-green-400 transition-colors">
                  製造の流れ
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-green-400 transition-colors">
                  よくある質問
                </Link>
              </li>
              <li>
                <Link href="/#records" className="hover:text-green-400 transition-colors">
                  製造実績
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">お問い合わせ</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://form.run/@inclue-contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-400 transition-colors"
                >
                  お問い合わせフォーム
                </a>
              </li>
              <li>
                <a
                  href="mailto:haneul-factory@inclue-llc.jp"
                  className="hover:text-green-400 transition-colors"
                >
                  haneul-factory@inclue-llc.jp
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="https://note.com/inside_haneul"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-400 transition-colors"
                >
                  note（製造実績・お知らせ）
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-sm text-gray-500 flex flex-col sm:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} Haneul Factory / Inclue LLC. All rights reserved.</p>
          <p>
            運営：
            <a
              href="https://inclue-llc.jp"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300 transition-colors"
            >
              Inclue LLC.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
