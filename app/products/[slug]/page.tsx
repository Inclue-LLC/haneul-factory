import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProductBySlug, categories } from "@/lib/products";
import type { Metadata } from "next";

const CONTACT_URL = "https://form.run/@inclue-contact";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} | ハヌルファクトリー`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = categories.find((c) => c.id === product.category);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-8 flex items-center gap-2">
        <Link href="/" className="hover:text-green-600 transition-colors">トップ</Link>
        <span>/</span>
        <Link href="/#products" className="hover:text-green-600 transition-colors">製品一覧</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">{product.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl">{category?.emoji}</span>
          <span className="text-sm text-green-700 font-semibold bg-green-100 px-3 py-1 rounded-full">
            {category?.name}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
        <p className="text-gray-600 text-lg leading-relaxed">{product.description}</p>
      </div>

      {/* Features */}
      {product.features.length > 0 && (
        <div className="bg-green-50 rounded-2xl p-6 mb-8">
          <h2 className="font-bold text-gray-900 mb-4 text-lg">特徴</h2>
          <ul className="space-y-2">
            {product.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-gray-700">
                <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {f}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Product Details */}
      {(product.size || product.material || product.packaging || product.options) && (
        <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-8 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-4 text-lg border-b border-gray-100 pb-3 flex items-center gap-2">
            <span className="w-1 h-5 bg-green-500 rounded-full inline-block" />
            商品詳細
          </h2>
          <dl className="space-y-4">
            {product.size && (
              <div className="grid grid-cols-3 gap-4">
                <dt className="text-sm font-semibold text-gray-500 col-span-1">サイズ</dt>
                <dd className="text-gray-800 col-span-2 text-sm">{product.size}</dd>
              </div>
            )}
            {product.material && (
              <div className="grid grid-cols-3 gap-4 border-t border-gray-50 pt-4">
                <dt className="text-sm font-semibold text-gray-500 col-span-1">素材</dt>
                <dd className="text-gray-800 col-span-2 text-sm">{product.material}</dd>
              </div>
            )}
            {product.packaging && (
              <div className="grid grid-cols-3 gap-4 border-t border-gray-50 pt-4">
                <dt className="text-sm font-semibold text-gray-500 col-span-1">梱包</dt>
                <dd className="text-gray-800 col-span-2 text-sm">{product.packaging}</dd>
              </div>
            )}
            {product.options && (
              <div className="grid grid-cols-3 gap-4 border-t border-gray-50 pt-4">
                <dt className="text-sm font-semibold text-gray-500 col-span-1">オプション</dt>
                <dd className="text-gray-800 col-span-2 text-sm">{product.options}</dd>
              </div>
            )}
          </dl>
        </div>
      )}

      {/* Sample & Production */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        {product.sampleFee && (
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-green-500 rounded-full inline-block" />
              サンプル
            </h2>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex justify-between">
                <span className="text-gray-500">サンプル製造費</span>
                <span className="font-medium">{product.sampleFee}</span>
              </li>
              {product.sampleDays && (
                <li className="flex justify-between">
                  <span className="text-gray-500">サンプル納期</span>
                  <span className="font-medium">{product.sampleDays}</span>
                </li>
              )}
            </ul>
            <p className="text-xs text-gray-400 mt-3">※サンプルを製造せず、直接量産することも可能です。</p>
          </div>
        )}

        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-green-500 rounded-full inline-block" />
            量産
          </h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex justify-between">
              <span className="text-gray-500">最低量産個数</span>
              <span className="font-medium">{product.minQty}個</span>
            </li>
            {product.productionDays && (
              <li className="flex justify-between">
                <span className="text-gray-500">量産期間</span>
                <span className="font-medium">{product.productionDays}</span>
              </li>
            )}
          </ul>
          {product.productionDays && (
            <p className="text-xs text-gray-400 mt-3">※配送・通関の状況により前後する場合がございます。</p>
          )}
        </div>
      </div>

      {/* Pricing */}
      {product.pricing.length > 0 && (
        <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-8 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
            <span className="w-1 h-5 bg-green-500 rounded-full inline-block" />
            製造単価（配送料込み）
          </h2>
          <p className="text-sm text-gray-500 mb-4">※単価はデザインごとに適用されます</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-3 font-semibold text-gray-600 rounded-l-lg">量産個数</th>
                  <th className="text-right p-3 font-semibold text-gray-600">単価（税抜）</th>
                  <th className="text-right p-3 font-semibold text-gray-600 rounded-r-lg">単価（税込）</th>
                </tr>
              </thead>
              <tbody>
                {product.pricing.map((row, i) => (
                  <tr key={i} className="border-t border-gray-50 hover:bg-green-50 transition-colors">
                    <td className="p-3 font-medium text-gray-800">{row.qty}</td>
                    <td className="p-3 text-right text-gray-800">{row.price}</td>
                    <td className="p-3 text-right text-green-700 font-semibold">{row.priceWithTax}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Submission Data */}
      {(product.submissionFormat || product.submissionDpi || product.submissionColor || product.templateUrl) && (
        <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-8 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-green-500 rounded-full inline-block" />
            入稿データについて
          </h2>
          <dl className="space-y-3">
            {product.submissionDpi && (
              <div className="grid grid-cols-3 gap-4">
                <dt className="text-sm font-semibold text-gray-500">解像度</dt>
                <dd className="text-gray-800 col-span-2 text-sm">{product.submissionDpi}</dd>
              </div>
            )}
            {product.submissionColor && (
              <div className="grid grid-cols-3 gap-4 border-t border-gray-50 pt-3">
                <dt className="text-sm font-semibold text-gray-500">カラーモード</dt>
                <dd className="text-gray-800 col-span-2 text-sm">{product.submissionColor}</dd>
              </div>
            )}
            {product.submissionFormat && (
              <div className="grid grid-cols-3 gap-4 border-t border-gray-50 pt-3">
                <dt className="text-sm font-semibold text-gray-500">ファイル形式</dt>
                <dd className="text-gray-800 col-span-2 text-sm">{product.submissionFormat}</dd>
              </div>
            )}
            {product.templateUrl && (
              <div className="grid grid-cols-3 gap-4 border-t border-gray-50 pt-3">
                <dt className="text-sm font-semibold text-gray-500">テンプレート</dt>
                <dd className="col-span-2">
                  <a
                    href={product.templateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 underline text-sm hover:text-green-700"
                  >
                    テンプレートをダウンロード
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      )}

      {/* Submission method */}
      {product.submissionItems && product.submissionItems.length > 0 && (
        <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-8 shadow-sm">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-green-500 rounded-full inline-block" />
            データ入稿方法
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            下記の情報を記載のうえ、
            <a href={`mailto:${product.submissionEmail}`} className="text-green-600 underline font-medium">
              {product.submissionEmail}
            </a>
            宛にメールでご入稿ください。
          </p>
          <ul className="space-y-2">
            {product.submissionItems.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-green-500 font-bold shrink-0">・</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* CTA */}
      <div className="bg-red-50 border border-red-100 rounded-2xl p-6 text-center">
        <p className="text-gray-700 font-semibold mb-4">ご不明な点はお気軽にお問い合わせください</p>
        <a
          href={CONTACT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700 transition-colors"
        >
          📩 お問い合わせはこちら
        </a>
      </div>

      {/* Back link */}
      <div className="mt-10 text-center">
        <Link href="/#products" className="text-green-600 hover:text-green-700 font-medium flex items-center justify-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          製品一覧に戻る
        </Link>
      </div>
    </div>
  );
}
