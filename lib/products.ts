export type Product = {
  slug: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  size?: string;
  material?: string;
  packaging?: string;
  options?: string;
  sampleFee?: string;
  sampleDays?: string;
  minQty: number;
  productionDays?: string;
  pricing: { qty: string; price: string; priceWithTax: string }[];
  submissionFormat?: string;
  submissionDpi?: string;
  submissionColor?: string;
  templateUrl?: string;
  submissionEmail?: string;
  submissionItems?: string[];
  notesUrl?: string;
};

export const categories = [
  {
    id: "mobile",
    name: "モバイルグッズ",
    emoji: "📱",
  },
  {
    id: "sticker",
    name: "シール・ステッカー",
    emoji: "✨",
  },
  {
    id: "acrylic",
    name: "アクリルグッズ",
    emoji: "💎",
  },
  {
    id: "keychain",
    name: "キーホルダー",
    emoji: "🔑",
  },
  {
    id: "stationery",
    name: "ステーショナリー",
    emoji: "📝",
  },
];

export const products: Product[] = [
  {
    slug: "smartphone-grip",
    name: "スマホグリップ",
    category: "mobile",
    description:
      "スマートフォンの背面に取り付けて使用する、便利で可愛いオリジナルスマホグリップです。落下防止に役立つ安心設計で、動画視聴・撮影時の安定感アップ。使用しないときは折りたたみ可能。本体はオリジナル形状で製作可能。ぷっくりとしたツヤのある仕上がりで、物販・POP UP・ノベルティにも人気の商品です。",
    features: [
      "落下防止に役立つ安心設計",
      "動画視聴・撮影時の安定感アップ",
      "使用しないときは折りたたみ可能",
      "オリジナル形状で製作可能",
    ],
    size: "42〜80mm × 42〜80mm",
    material: "アクリル / ABS樹脂",
    packaging: "フック穴付きOPP袋",
    options: "グリップ部分は白or黒からお選びいただけます",
    sampleFee: "3,000円（税込3,300円）",
    sampleDays: "約20日間",
    minQty: 50,
    productionDays: "約30日間",
    pricing: [
      { qty: "50個", price: "500円", priceWithTax: "税込550円" },
      { qty: "100個", price: "400円", priceWithTax: "税込440円" },
      { qty: "150個", price: "380円", priceWithTax: "税込418円" },
      { qty: "200個", price: "360円", priceWithTax: "税込396円" },
      { qty: "300個", price: "340円", priceWithTax: "税込374円" },
      { qty: "500個", price: "300円", priceWithTax: "税込330円" },
      { qty: "1,000個", price: "250円", priceWithTax: "税込275円" },
    ],
    submissionFormat: "PSDファイル",
    submissionDpi: "400dpi",
    submissionColor: "CMYK",
    templateUrl: "https://drive.google.com/file/d/1WZ6hyDjkoMBrZLSWbkb6Kp5JEZGdk4Eb/view",
    submissionEmail: "haneulfactory@gmail.com",
    submissionItems: [
      "サンプル製造の有無",
      "量産個数（サンプル製造後に量産個数を決定する場合は記載不要）",
      "グリップカラー（白or黒）",
      "商品納品先",
    ],
  },
  {
    slug: "water-seal",
    name: "ウォーターシール",
    category: "sticker",
    description:
      "水に濡れても剥がれにくい耐水性の高いシールです。飲み物のボトルやスマホなど、様々なアイテムに貼り付けることができます。",
    features: ["耐水性が高い", "鮮やかな発色", "様々な形状に対応"],
    minQty: 50,
    pricing: [],
  },
  {
    slug: "half-cut-seal",
    name: "ハーフカットシール",
    category: "sticker",
    description:
      "台紙からシールだけを剥がしやすい、使い勝手の良いハーフカットシールです。個包装や手帳デコなどに最適です。",
    features: ["台紙から剥がしやすい", "手帳デコに最適", "個包装対応"],
    minQty: 50,
    pricing: [],
  },
  {
    slug: "glitter-half-cut-seal",
    name: "キラキラハーフカットシール",
    category: "sticker",
    description:
      "ラメ・ホログラムが輝く特別な仕上がりのハーフカットシールです。推し活グッズやプレゼントにぴったりです。",
    features: ["ラメ・ホログラム加工", "特別感のある仕上がり", "推し活に最適"],
    minQty: 50,
    pricing: [],
  },
  {
    slug: "acrylic-keychain",
    name: "アクリルキーホルダー",
    category: "acrylic",
    description:
      "透明感のあるアクリル素材を使用したキーホルダーです。イラストや写真を美しく印刷でき、バッグや鍵につけて楽しめます。",
    features: ["透明感のあるアクリル素材", "鮮やかな印刷", "両面印刷対応"],
    minQty: 50,
    pricing: [],
  },
  {
    slug: "umbrella-marker",
    name: "アンブレラマーカー",
    category: "acrylic",
    description:
      "傘に取り付けるオリジナルマーカーです。自分の傘を見分けるためのアイテムとして、イベントや企業のノベルティにも人気です。",
    features: ["傘に取り付け可能", "オリジナルデザイン対応", "ノベルティに最適"],
    minQty: 50,
    pricing: [],
  },
  {
    slug: "acrylic-carabiner",
    name: "アクリルカラビナ",
    category: "acrylic",
    description:
      "バッグや鍵に取り付けられるカラビナ型のアクリルグッズです。実用性とデザイン性を兼ね備えた人気商品です。",
    features: ["カラビナで取り付け簡単", "実用的なデザイン", "バッグ・鍵に対応"],
    minQty: 50,
    pricing: [],
  },
  {
    slug: "acrylic-clip",
    name: "アクリルクリップ",
    category: "acrylic",
    description:
      "書類やメモを挟むためのアクリルクリップです。デスクに飾れるオリジナルグッズとしても人気です。",
    features: ["書類・メモを挟める", "デスクに飾れる", "オリジナルデザイン対応"],
    minQty: 50,
    pricing: [],
  },
  {
    slug: "acrylic-stand",
    name: "アクリルスタンド",
    category: "acrylic",
    description:
      "推し活の定番！キャラクターやイラストをアクリルスタンドにしてデスクに飾れます。ライブやイベントの物販にも大人気です。",
    features: ["推し活の定番アイテム", "デスクに飾れる", "オリジナル形状対応", "物販・イベントに最適"],
    minQty: 50,
    pricing: [],
  },
  {
    slug: "acrylic-coaster",
    name: "アクリルコースター",
    category: "acrylic",
    description:
      "コップの下に敷くオリジナルアクリルコースターです。透明感のある美しい仕上がりで、贈り物やノベルティにも喜ばれます。",
    features: ["透明感のある仕上がり", "日常使いできる実用品", "贈り物・ノベルティに最適"],
    minQty: 50,
    pricing: [],
  },
  {
    slug: "pvc-keychain",
    name: "PVCキーホルダー",
    category: "keychain",
    description:
      "柔らかいPVC素材で作られたキーホルダーです。立体的な形状と鮮やかな色彩で、キャラクターグッズや推し活アイテムに人気です。",
    features: ["柔らかいPVC素材", "立体的な形状", "鮮やかな発色", "推し活アイテムに最適"],
    minQty: 50,
    pricing: [],
  },
  {
    slug: "sticky-notes",
    name: "付箋メモ",
    category: "stationery",
    description:
      "オリジナルデザインの付箋メモです。手帳や本、デスクに貼って使えます。推し活グッズや企業のノベルティとして人気です。",
    features: ["オリジナルデザイン対応", "手帳デコに最適", "ノベルティに人気"],
    minQty: 50,
    pricing: [],
  },
  {
    slug: "a6-memo",
    name: "A6メモ帳",
    category: "stationery",
    description:
      "持ち運びに便利なA6サイズのオリジナルメモ帳です。表紙にオリジナルデザインを印刷でき、イベントや物販に最適です。",
    features: ["A6サイズで持ち運び便利", "表紙オリジナルデザイン", "イベント・物販に最適"],
    minQty: 50,
    pricing: [],
  },
  {
    slug: "clear-file",
    name: "クリアファイル",
    category: "stationery",
    description:
      "A4サイズのオリジナルクリアファイルです。イラストや写真を美しく印刷でき、イベントの物販やノベルティとして定番のアイテムです。",
    features: ["A4サイズ対応", "鮮やかな印刷", "物販・ノベルティの定番"],
    minQty: 50,
    pricing: [],
  },
  {
    slug: "washi-tape",
    name: "和紙マスキングテープ",
    category: "stationery",
    description:
      "和紙素材のオリジナルマスキングテープです。手帳デコやラッピングに使えます。繊細な色合いと質感が人気の理由です。",
    features: ["和紙素材の上品な質感", "手帳デコに最適", "ラッピングにも使える"],
    minQty: 50,
    pricing: [],
  },
];

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((p) => p.category === categoryId);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
