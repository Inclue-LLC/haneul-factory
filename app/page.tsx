import Link from "next/link";
import { categories, getProductsByCategory } from "@/lib/products";

const CONTACT_URL = "https://form.run/@inclue-contact";
const NOTE_URL = "https://note.com/inside_haneul/m/mc812701bb001";

const flowSteps = [
  { step: 1, title: "デザイン作成", description: "テンプレートや注意事項に沿ってデザインを作成します。" },
  { step: 2, title: "データ送付", description: "デザインと必要情報をメール（haneul-factory@inclue-llc.jp）宛に送付します。" },
  { step: 3, title: "データ確認", description: "入稿データ・設計図の確認を行います。" },
  { step: 4, title: "サンプル or 量産", description: "サンプル制作または量産を開始します。" },
  { step: 5, title: "納品", description: "完成した商品を納品いたします。" },
  { step: 6, title: "お支払い", description: "納品日の翌月末日までに請求書記載の口座へお振込みください。" },
];

const faqs = [
  {
    q: "製造までの流れを教えて下さい。",
    a: "デザイン作成 → データ送付 → データ確認 → サンプル or 量産 → 納品 → お支払いの順で進みます。詳細は「製造の流れ」をご確認ください。",
  },
  {
    q: "製造単価がデザインごとに適用されるとはどういうことですか？",
    a: "同じ商品を複数デザインで製作する場合、デザインごとの個数に対応した単価で製造となります。例）スマホグリップ3種類をそれぞれ50個・50個・100個製造する場合、デザインAを50個→@500円、デザインBを50個→@500円、デザインCを100個→@400円（200個時の単価は適用されません）。",
  },
  {
    q: "テンプレートはありますか？",
    a: "各商品ページの「入稿ファイル形式」よりテンプレートまたはデザイン制作例をダウンロードいただけます。デザイン制作時の注意点をよく読んだ上で、デザインを作成してください。",
  },
  {
    q: "デザインの入稿方法について教えてください。",
    a: "各商品ページの「ファイル入稿方法」に記載の必要情報とともに、haneul-factory@inclue-llc.jp宛にメールでお送りください。",
  },
  {
    q: "製造費用以外に発生する費用はありますか？",
    a: "製造費用以外に別途発生する費用はございません。製造費用に、送料や関税などの諸費用が既に含まれています。",
  },
  {
    q: "支払いはどのタイミングで行えばよいですか？",
    a: "商品納品日の翌月末日までに、請求書に記載の指定口座にお振り込みをお願いいたします。",
  },
  {
    q: "告知・宣伝の協力はしていただけますか？",
    a: "よろしければ弊社資料やnoteにて紹介させていただき、告知のお手伝いをいたします。掲載例はnoteの製造実績ページをご覧ください。",
  },
  {
    q: "まずはお見積りをお願いしたいです。",
    a: "お問合せフォームよりお気軽にご連絡ください。",
    link: { text: "お問合せフォームはこちら", url: CONTACT_URL },
  },
];

const records = [
  {
    category: "スマホグリップ",
    items: [
      { name: "てらおかなつみ様", url: "https://note.com/inside_haneul/n/n6ae45230ce0a?magazine_key=mc812701bb001" },
      { name: "穂の湯様", url: "https://note.com/inside_haneul/n/n20535b9b8bbe?magazine_key=mc812701bb001" },
      { name: "歯のマンガ様", url: "https://note.com/inside_haneul/n/nf8c82fe4d8a3?magazine_key=mc812701bb001" },
      { name: "mog様", url: "https://note.com/inside_haneul/n/n38d2393e3b08?magazine_key=mc812701bb001" },
      { name: "DDBR様", url: "https://note.com/inside_haneul/n/nf1a56bc5d9e3?magazine_key=mc812701bb001" },
      { name: "JAM STYLE様", url: "https://note.com/inside_haneul/n/n8c3ff9f87865?magazine_key=mc812701bb001" },
      { name: "peichan.様", url: "https://note.com/inside_haneul/n/n4557715eab73?magazine_key=mc812701bb001" },
      { name: "こはらなつ様", url: "https://note.com/inside_haneul/n/na3a233a4d824?magazine_key=mc812701bb001" },
      { name: "shigemi様", url: "https://note.com/inside_haneul/n/ne9a1da948923?magazine_key=mc812701bb001" },
      { name: "アルケミノート様", url: "https://note.com/inside_haneul/n/n4ac5fde7c59b?magazine_key=mc812701bb001" },
      { name: "しろくまななみん様", url: "https://note.com/relative2w/n/n96b5d8ec3eb9?magazine_key=mc812701bb001" },
      { name: "じゅん様", url: "https://note.com/relative2w/n/n668272a7adb3?magazine_key=mc812701bb001" },
    ],
  },
  {
    category: "AirPodsケース",
    items: [
      { name: "じゅん様", url: "https://note.com/relative2w/n/n52ea15fe5cbb?magazine_key=mc812701bb001" },
      { name: "歯のマンガ様", url: "https://note.com/inside_haneul/n/n0a13d04c593d?magazine_key=mc812701bb001" },
    ],
  },
  {
    category: "付箋メモ",
    items: [
      { name: "アルケミノート様", url: "https://note.com/haneul_factory/n/n6114652172cb?magazine_key=mc812701bb001" },
      { name: "さかもとこのみ様", url: "https://note.com/haneul_factory/n/nd6352501d201?magazine_key=mc812701bb001" },
      { name: "あまお様", url: "https://note.com/haneul_factory/n/ncb9e9a34316a?magazine_key=mc812701bb001" },
      { name: "Nuinui様", url: "https://note.com/haneul_factory/n/n990814e0dc9b?magazine_key=mc812701bb001" },
      { name: "まいにちパン子🍞様", url: "https://note.com/inside_haneul/n/n052f73178ba1?magazine_key=mc812701bb001" },
      { name: "3本しっぽのビションフリーゼ様", url: "https://note.com/haneul_factory/n/n38b7d541537e?magazine_key=mc812701bb001" },
    ],
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            <span>✨</span>
            <span>200以上の製造実績</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
            韓国雑貨・推し活グッズの
            <br />
            <span className="text-green-600">OEM製造</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">
            韓国キャラクターブランド「Studio Haneul」が運営するグッズ製造サービス。
            スマホグリップやアクリルスタンドなど、人気の韓国雑貨を
            <strong className="text-gray-800">小ロット（50個〜）</strong>
            から製作可能。個人作家から企業IPまで対応します。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-green-700 transition-colors shadow-lg shadow-green-200"
            >
              📩 お問い合わせはこちら
            </a>
            <Link
              href="/#products"
              className="border-2 border-green-600 text-green-700 px-8 py-4 rounded-full text-lg font-bold hover:bg-green-50 transition-colors"
            >
              製品一覧を見る
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: "📦", title: "小ロット対応", desc: "50個〜の小ロットから製造可能。個人作家さんも気軽にご依頼いただけます。" },
              { icon: "🏆", title: "200以上の製造実績", desc: "個人作家から企業IPまで、豊富な製造実績があります。" },
              { icon: "🚚", title: "送料・関税込み", desc: "製造費用に送料・関税などの諸費用が含まれています。追加費用なし。" },
            ].map((f) => (
              <div key={f.title} className="bg-green-50 rounded-2xl p-6 text-center">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">製品一覧</h2>
            <p className="text-gray-500 text-lg">カテゴリーから製品をお探しください</p>
          </div>
          <div className="space-y-12">
            {categories.map((cat) => {
              const catProducts = getProductsByCategory(cat.id);
              return (
                <div key={cat.id}>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-2xl">{cat.emoji}</span>
                    <h3 className="text-xl font-bold text-gray-800">{cat.name}</h3>
                    <div className="flex-1 h-px bg-green-200 ml-2" />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {catProducts.map((product) => (
                      <Link
                        key={product.slug}
                        href={`/products/${product.slug}`}
                        className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-green-300 hover:shadow-md transition-all group"
                      >
                        <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{cat.emoji}</div>
                        <h4 className="font-semibold text-gray-900 text-sm mb-1">{product.name}</h4>
                        <p className="text-xs text-gray-500 line-clamp-2">{product.description.slice(0, 50)}...</p>
                        <div className="mt-3 text-xs text-green-600 font-medium flex items-center gap-1">
                          詳細を見る
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-14 bg-green-600">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">まずはお気軽にお問い合わせください</h2>
          <p className="text-green-100 mb-8 text-lg">お見積もり・ご相談は無料です。</p>
          <a
            href={CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-green-700 px-10 py-4 rounded-full text-lg font-bold hover:bg-green-50 transition-colors shadow-lg"
          >
            📩 お問い合わせはこちら
          </a>
        </div>
      </section>

      {/* How it works */}
      <section id="flow" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">製造の流れ</h2>
            <p className="text-gray-500 text-lg">ご注文から納品までの流れをご説明します</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {flowSteps.map((step) => (
              <div key={step.step} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center text-lg font-bold shrink-0">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">よくあるご質問</h2>
            <p className="text-gray-500 text-lg">お問い合わせの多いご質問をまとめました</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm group">
                <summary className="flex items-start gap-3 p-5 cursor-pointer font-semibold text-gray-900 list-none">
                  <span className="text-green-600 font-bold text-lg shrink-0">Q.</span>
                  <span className="flex-1">{faq.q}</span>
                  <svg
                    className="w-5 h-5 text-gray-400 shrink-0 mt-0.5 group-open:rotate-180 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5 text-gray-600 leading-relaxed flex gap-3">
                  <span className="text-green-600 font-bold shrink-0">A.</span>
                  <p>
                    {faq.a}
                    {"link" in faq && faq.link && (
                      <>
                        {" "}
                        <a
                          href={faq.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-green-600 underline hover:text-green-700"
                        >
                          {faq.link.text}
                        </a>
                      </>
                    )}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Records */}
      <section id="records" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">製造実績（一部）</h2>
            <p className="text-gray-500 text-lg">多くのクリエイター・ブランド様にご利用いただいています</p>
          </div>
          <div className="space-y-10">
            {records.map((rec) => (
              <div key={rec.category}>
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-green-500 rounded-full inline-block" />
                  {rec.category}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {rec.items.map((item) => (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-50 hover:bg-green-50 border border-gray-100 hover:border-green-200 rounded-xl px-4 py-3 text-sm text-gray-700 hover:text-green-700 transition-all text-center font-medium"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a
              href={NOTE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-full font-bold hover:bg-gray-700 transition-colors"
            >
              もっと製造実績を見る
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-emerald-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">あなたのグッズを製造しませんか？</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            50個〜の小ロットから対応。まずはお気軽にご相談ください。見積もり・相談は無料です。
          </p>
          <a
            href={CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-10 py-4 rounded-full text-xl font-bold hover:bg-green-700 transition-colors shadow-lg shadow-green-200"
          >
            📩 お問い合わせはこちら
          </a>
        </div>
      </section>
    </>
  );
}
