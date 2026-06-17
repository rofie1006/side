// Lumière 璀璨飾品 — Product Data
// Design: French Luxury Minimalism

export interface Product {
  id: string;
  name: string;
  nameEn: string;
  category: 'necklace' | 'bracelet' | 'earring' | 'other';
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  material: string;
  tags: string[];
  inStock: boolean;
  isNew?: boolean;
  isBestseller?: boolean;
}

export const products: Product[] = [
  // 項鍊 Necklaces
  {
    id: 'n001',
    name: '璀璨星光鑽石項鍊',
    nameEn: 'Starlight Diamond Necklace',
    category: 'necklace',
    price: 12800,
    originalPrice: 15800,
    image: '/manus-storage/necklace_01_8b418c64.png',
    description: '以18K黃金精製，鑲嵌一顆0.3克拉天然鑽石，璀璨光芒如星光般閃耀。細緻的鏈條設計，貼合頸部曲線，展現優雅氣質。',
    material: '18K黃金 · 天然鑽石 0.3ct',
    tags: ['鑽石', '18K金', '精選'],
    inStock: true,
    isNew: true,
    isBestseller: true,
  },
  {
    id: 'n002',
    name: '玫瑰珍珠頸鍊',
    nameEn: 'Rose Pearl Necklace',
    category: 'necklace',
    price: 8600,
    image: '/manus-storage/necklace_02_390e9256.png',
    description: '精選天然淡水珍珠，以玫瑰金細鏈懸掛，珍珠圓潤光澤，散發溫柔浪漫的氣息。適合日常佩戴或特殊場合。',
    material: '14K玫瑰金 · 天然淡水珍珠',
    tags: ['珍珠', '玫瑰金', '浪漫'],
    inStock: true,
    isBestseller: true,
  },
  {
    id: 'n003',
    name: '奢華水晶層疊項鍊',
    nameEn: 'Crystal Layered Necklace',
    category: 'necklace',
    price: 6800,
    image: '/manus-storage/necklace_03_90c4e445.png',
    description: '多層次細鏈設計，點綴施華洛世奇水晶，層疊效果豐富而不繁雜。一件單品即可展現多層次搭配的時尚感。',
    material: '18K鍍金 · 施華洛世奇水晶',
    tags: ['水晶', '層疊', '時尚'],
    inStock: true,
    isNew: true,
  },
  {
    id: 'n004',
    name: '愛心花紋銀鍊',
    nameEn: 'Heart Floral Silver Necklace',
    category: 'necklace',
    price: 4800,
    image: '/manus-storage/necklace_04_8c290e41.png',
    description: '純銀打造的心形吊墜，精緻花紋雕刻工藝，可開合的設計讓您收藏最珍貴的記憶。附贈精美禮盒。',
    material: '925純銀 · 手工雕刻',
    tags: ['純銀', '愛心', '禮物'],
    inStock: true,
  },
  // 手鍊 Bracelets
  {
    id: 'b001',
    name: '閃耀全鑽石手鍊',
    nameEn: 'Full Diamond Tennis Bracelet',
    category: 'bracelet',
    price: 28800,
    originalPrice: 35000,
    image: '/manus-storage/bracelet_01_f79b519f.png',
    description: '經典網球手鍊設計，整圈鑲嵌天然鑽石，共計1.5克拉，每顆鑽石均經GIA認證。璀璨奪目，是最高貴的腕間裝飾。',
    material: '18K白金 · 天然鑽石 1.5ct GIA認證',
    tags: ['鑽石', '白金', '高端'],
    inStock: true,
    isBestseller: true,
  },
  {
    id: 'b002',
    name: '星月心形魅力手鍊',
    nameEn: 'Star Moon Charm Bracelet',
    category: 'bracelet',
    price: 5600,
    image: '/manus-storage/bracelet_02_b5cd19e5.png',
    description: '玫瑰金細鏈搭配星星、月亮、愛心三種吊飾，每個符號都代表著美好的祝願。輕盈靈動，適合日常佩戴。',
    material: '14K玫瑰金 · 施華洛世奇水晶',
    tags: ['玫瑰金', '星月', '可愛'],
    inStock: true,
    isNew: true,
  },
  {
    id: 'b003',
    name: '海水珍珠嫵麗手鍊',
    nameEn: 'Freshwater Pearl Bracelet',
    category: 'bracelet',
    price: 7200,
    image: '/manus-storage/bracelet_03_ef0dfdee.png',
    description: '精選天然淡水珍珠串成，每顆珍珠均勻圓潤，搭配18K金扣頭，優雅大方。珍珠象徵純潔與智慧，是送禮的絕佳選擇。',
    material: '天然淡水珍珠 · 18K金扣',
    tags: ['珍珠', '優雅', '禮物'],
    inStock: true,
    isBestseller: true,
  },
  {
    id: 'b004',
    name: '花卉彩金寶石手環',
    nameEn: 'Floral Gold Gemstone Bangle',
    category: 'bracelet',
    price: 9800,
    image: '/manus-storage/bracelet_04_5231431c.png',
    description: '18K黃金手環，精緻花卉圖案雕刻，點綴天然彩色寶石，色彩豐富而不失典雅。固定式設計，佩戴方便。',
    material: '18K黃金 · 天然彩色寶石',
    tags: ['黃金', '花卉', '彩寶'],
    inStock: true,
  },
  // 耳環 Earrings
  {
    id: 'e001',
    name: '水滴水晶垂墜耳環',
    nameEn: 'Crystal Teardrop Earrings',
    category: 'earring',
    price: 4200,
    image: '/manus-storage/earring_01_a703f17d.png',
    description: '水滴形施華洛世奇水晶，在光線下折射出七彩光芒。金色耳鉤設計，長度適中，搖曳生姿。適合宴會、婚禮等正式場合。',
    material: '18K鍍金 · 施華洛世奇水晶',
    tags: ['水晶', '垂墜', '宴會'],
    inStock: true,
    isBestseller: true,
  },
  {
    id: 'e002',
    name: '玫金珍珠耳釘',
    nameEn: 'Rose Gold Pearl Studs',
    category: 'earring',
    price: 3800,
    image: '/manus-storage/earring_02_ce977f06.png',
    description: '天然淡水珍珠配以玫瑰金耳托，簡約而不失高貴。珍珠直徑8mm，光澤飽滿，適合各種場合佩戴。',
    material: '14K玫瑰金 · 天然淡水珍珠 8mm',
    tags: ['珍珠', '玫瑰金', '日常'],
    inStock: true,
    isNew: true,
  },
  {
    id: 'e003',
    name: '全鑽石圈圈耳環',
    nameEn: 'Diamond Pave Hoop Earrings',
    category: 'earring',
    price: 15800,
    originalPrice: 18800,
    image: '/manus-storage/earring_03_9b72f121.png',
    description: '整圈鑲嵌密釘鑽石的圓形耳環，直徑2cm，共計0.8克拉天然鑽石。360度閃耀，是最耀眼的耳飾選擇。',
    material: '18K黃金 · 天然鑽石 0.8ct',
    tags: ['鑽石', '圓圈', '奢華'],
    inStock: true,
  },
  {
    id: 'e004',
    name: '蝴蝶翼水晶耳環',
    nameEn: 'Butterfly Wing Crystal Earrings',
    category: 'earring',
    price: 3200,
    image: '/manus-storage/earring_04_debf2121.png',
    description: '輕盈的蝴蝶翼造型，鑲嵌細小水晶，如蝴蝶振翅般靈動。925純銀材質，輕巧舒適，適合日常佩戴。',
    material: '925純銀 · 施華洛世奇水晶',
    tags: ['蝴蝶', '水晶', '可愛'],
    inStock: true,
    isNew: true,
  },
  // 其他類 Others
  {
    id: 'o001',
    name: '花卉寶石戒指',
    nameEn: 'Floral Gemstone Ring',
    category: 'other',
    price: 6800,
    image: '/manus-storage/other_01_4d1a8d1a.png',
    description: '18K黃金花形戒指，中央鑲嵌粉色碧璽，花瓣上密鑲鑽石，精緻工藝令人驚嘆。可依手圍訂製尺寸。',
    material: '18K黃金 · 天然碧璽 · 鑽石',
    tags: ['戒指', '碧璽', '花卉'],
    inStock: true,
    isBestseller: true,
  },
  {
    id: 'o002',
    name: '珍珠水晶髮簪',
    nameEn: 'Pearl Crystal Hair Pin',
    category: 'other',
    price: 2800,
    image: '/manus-storage/other_02_cddb95c6.png',
    description: '精緻的珍珠與水晶組合髮簪，適合婚禮、宴會等場合。手工製作，每件都是獨一無二的藝術品。',
    material: '14K鍍金 · 天然珍珠 · 施華洛世奇水晶',
    tags: ['髮飾', '珍珠', '婚禮'],
    inStock: true,
    isNew: true,
  },
  {
    id: 'o003',
    name: '彩色蝴蝶胸針',
    nameEn: 'Colorful Butterfly Brooch',
    category: 'other',
    price: 3600,
    image: '/manus-storage/other_03_af769873.png',
    description: '彩色琺瑯工藝製作的蝴蝶胸針，翅膀鑲嵌彩色水晶，色彩斑斕如真實蝴蝶。可別於外套、包包或帽子上。',
    material: '18K鍍金 · 彩色琺瑯 · 施華洛世奇水晶',
    tags: ['胸針', '蝴蝶', '彩色'],
    inStock: true,
  },
  {
    id: 'o004',
    name: '星月水晶腳鍊',
    nameEn: 'Star Moon Crystal Anklet',
    category: 'other',
    price: 2400,
    image: '/manus-storage/other_04_a80eedc3.png',
    description: '纖細的黃金腳鍊，點綴星星、月亮吊飾與水晶珠，輕盈靈動。可調節長度，適合各種腳圍。',
    material: '14K鍍金 · 施華洛世奇水晶',
    tags: ['腳鍊', '星月', '夏日'],
    inStock: true,
    isNew: true,
  },
];

export const categories = [
  { id: 'necklace', name: '項鍊', nameEn: 'Necklaces', icon: '📿', image: '/manus-storage/category_banner_necklace_99486f48.png' },
  { id: 'bracelet', name: '手鍊', nameEn: 'Bracelets', icon: '💎', image: '/manus-storage/category_banner_bracelet_966fea4d.png' },
  { id: 'earring', name: '耳環', nameEn: 'Earrings', icon: '✨', image: '/manus-storage/category_banner_earring_4ce38daa.png' },
  { id: 'other', name: '其它類', nameEn: 'Others', icon: '💍', image: '/manus-storage/category_banner_other_80663fa1.png' },
];

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category === category);
}

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.isBestseller || p.isNew).slice(0, 8);
}
