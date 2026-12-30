import { PRODUCT_DETAILS } from './productDetails';

function buildProductImages(collectionFolder, productFolder, files) {
  return files.map((file) =>
    encodeURI(`/images/Products/${collectionFolder}/${productFolder}/${file}`)
  );
}

const NON_SHIRT_KIDS_SLUGS = new Set([
  'little-princess-ball-gown',
  'little-bloom-waistcoat-set',
  'little-ethnic-kids-set',
  'little-ivory-cotton-kids-co-ord-set',
  'sandstone-weave-handloom-kids-co-ord-set',
]);

const WHITE_BASE_SLUGS = new Set([
  'little-ivory-cotton-kids-co-ord-set',
  'little-bloom-waistcoat-set',
  'little-princess-ball-gown',
]);

function createProduct(collectionFolder, slug, name, folderName, files) {
  const images = buildProductImages(collectionFolder, folderName, files);
  const categoryLabels = {
    'embroidered-shirts': 'Embroidered Shirts',
    'china-collar': 'China Collar',
    kids: 'Kids',
  };
  const details = PRODUCT_DETAILS[slug] || {};
  const isKids = collectionFolder === 'kids';
  const productType = isKids ? 'Kids' : 'Adults';
  const isShirt = !isKids || !NON_SHIRT_KIDS_SLUGS.has(slug);
  const color =
    slug === 'forest-loom-china-collar'
      ? 'Green'
      : WHITE_BASE_SLUGS.has(slug)
        ? 'White'
        : 'Ivory / Off-White';
  const sizes = isKids ? ['3–4 Yrs', '5–6 Yrs', '7–8 Yrs', '9–10 Yrs'] : ['S', 'M', 'L', 'XL'];

  return {
    id: `${collectionFolder}--${slug}`,
    slug,
    name,
    folderName,
    collectionId: collectionFolder,
    categoryLabel: categoryLabels[collectionFolder] || collectionFolder,
    productType,
    isShirt,
    color,
    sizes,
    price: details.price || '₹999',
    shortDescription: details.shortDescription || '',
    description: details.description || '',
    highlights: Array.isArray(details.highlights) ? details.highlights : [],
    images,
    primaryImage: images[0],
  };
}

export const COLLECTIONS = [
  {
    id: 'embroidered-shirts',
    title: "MEN'S EMBROIDERED SHIRTS",
    shortTitle: "Men's Embroidered Shirts",
    eyebrow: 'Collection 01',
    buttonLabel: 'EXPLORE COLLECTION',
    path: '/collections/embroidered-shirts',
    coverImage: encodeURI('/images/Products/embroidered-shirts/Ivory Bloom/IMG_7372.JPG'),
    coverAlt: "Model wearing the Ivory Bloom men's embroidered shirt",
    products: [
      createProduct('embroidered-shirts', 'ivory-bloom', 'Ivory Bloom', 'Ivory Bloom', [
        'IMG_7372.JPG',
        'IMG_7373.JPG',
        'IMG_7374.JPG',
        'IMG_7375.JPG',
        'IMG_7376.JPG',
        'IMG_7377.JPG',
        'IMG_7378.JPG',
        'IMG_7379.JPG',
        'IMG_7380.JPG',
      ]),
      createProduct('embroidered-shirts', 'giraffe', 'Giraffe', 'Giraffe', [
        'IMG_7381.JPG',
        'IMG_7382.JPG',
        'IMG_7383.JPG',
        'IMG_7384.JPG',
        'IMG_7385.JPG',
        'IMG_7386.JPG',
        'IMG_7387.JPG',
        'IMG_7388.JPG',
        'IMG_7389.JPG',
      ]),
      createProduct(
        'embroidered-shirts',
        'floral-embroidered',
        'Floral Embroidered',
        'Floral Embroidered',
        [
          'IMG_7390.JPG',
          'IMG_7391.JPG',
          'IMG_7392.JPG',
          'IMG_7393.JPG',
          'IMG_7394.JPG',
          'IMG_7395.JPG',
          'IMG_7396.JPG',
          'IMG_7397.JPG',
        ]
      ),
      createProduct('embroidered-shirts', 'botanical-breeze', 'Botanical Breeze', 'Botanical Breeze', [
        'IMG_7475.JPG',
        'IMG_7476.JPG',
        'IMG_7477.JPG',
        'IMG_7478.JPG',
        'IMG_7479.JPG',
        'IMG_7480.JPG',
        'IMG_7481.JPG',
        'IMG_7482.JPG',
      ]),
      createProduct('embroidered-shirts', 'cactus-calm', 'Cactus Calm', 'Cactus Calm', [
        '157 (1).png',
        '157 (2).png',
        '157 (2) - Copy.png',
        '158 (1).png',
        '158 (1) - Copy.png',
        '159 (1).png',
        '159 (1) - Copy.png',
        '160 (1).png',
        '160 (1) - Copy.png',
      ]),
      createProduct('embroidered-shirts', 'golden-fish', 'Golden Fish', 'Golden Fish', [
        'IMG_7432.JPG',
        'IMG_7433.JPG',
        'IMG_7434.JPG',
        'IMG_7435.JPG',
        'IMG_7436.JPG',
        'IMG_7437.JPG',
        'IMG_7438.JPG',
        'IMG_7439.JPG',
        'IMG_7440.JPG',
      ]),
      createProduct('embroidered-shirts', 'golden-sun', 'Golden Sun', 'Golden Sun', [
        'IMG_7459.JPG',
        'IMG_7460.JPG',
        'IMG_7461.JPG',
        'IMG_7462.JPG',
        'IMG_7463.JPG',
        'IMG_7464.JPG',
        'IMG_7465.JPG',
        'IMG_7466.JPG',
      ]),
      createProduct('embroidered-shirts', 'horse-ride', 'Horse Ride', 'Horse Ride', [
        'IMG_7424.JPG',
        'IMG_7425.JPG',
        'IMG_7426.JPG',
        'IMG_7427.JPG',
        'IMG_7428.JPG',
        'IMG_7429.JPG',
        'IMG_7430.JPG',
        'IMG_7431.JPG',
      ]),
      createProduct('embroidered-shirts', 'lavender-bloom', 'Lavender Bloom', 'Lavender Bloom', [
        'IMG_7398.JPG',
        'IMG_7399.JPG',
        'IMG_7400.JPG',
        'IMG_7401.JPG',
        'IMG_7402.JPG',
        'IMG_7403.JPG',
        'IMG_7404.JPG',
        'IMG_7405.JPG',
        'IMG_7406.JPG',
      ]),
      createProduct('embroidered-shirts', 'meadow-bloom', 'Meadow Bloom', 'Meadow Bloom', [
        'IMG_7467.JPG',
        'IMG_7468.JPG',
        'IMG_7469.JPG',
        'IMG_7470.JPG',
        'IMG_7471.JPG',
        'IMG_7472.JPG',
        'IMG_7473.JPG',
        'IMG_7474.JPG',
      ]),
      createProduct('embroidered-shirts', 'ocean-ink', 'Ocean Ink', 'Ocean Ink', [
        'IMG_7416.JPG',
        'IMG_7417.JPG',
        'IMG_7418.JPG',
        'IMG_7419.JPG',
        'IMG_7420.JPG',
        'IMG_7421.JPG',
        'IMG_7422.JPG',
        'IMG_7423.JPG',
      ]),
      createProduct('embroidered-shirts', 'olive-botanical', 'Olive Botanical', 'Olive Botanical', [
        'IMG_7441.JPG',
        'IMG_7442.JPG',
        'IMG_7443.JPG',
        'IMG_7444.JPG',
        'IMG_7445.JPG',
        'IMG_7446.JPG',
        'IMG_7447.JPG',
        'IMG_7448.JPG',
        'IMG_7449.JPG',
      ]),
      createProduct('embroidered-shirts', 'palm-breeze', 'Palm Breeze', 'Palm Breeze', [
        'IMG_7450.JPG',
        'IMG_7451.JPG',
        'IMG_7452.JPG',
        'IMG_7453.JPG',
        'IMG_7454.JPG',
        'IMG_7455.JPG',
        'IMG_7456.JPG',
        'IMG_7457.JPG',
        'IMG_7458.JPG',
      ]),
      createProduct('embroidered-shirts', 'wild-bloom', 'Wild Bloom', 'Wild Bloom', [
        '144 (1).png',
        '144 (1) - Copy.png',
        '145 (1).png',
        '146 (1).png',
        '147 (1).png',
        '148 (1).png',
        '149 (1).png',
        '150 (1).png',
        '151 (1).png',
      ]),
    ],
  },
  {
    id: 'china-collar',
    title: 'CHINA COLLAR COLLECTION',
    shortTitle: 'China Collar Collection',
    eyebrow: 'Collection 02',
    buttonLabel: 'EXPLORE COLLECTION',
    path: '/collections/china-collar',
    coverImage: encodeURI('/images/Products/china-collar/Forest Loom – China Collar/G1.png'),
    coverAlt: 'Model wearing the Forest Loom – China Collar shirt',
    products: [
      createProduct(
        'china-collar',
        'forest-loom-china-collar',
        'Forest Loom – China Collar',
        'Forest Loom – China Collar',
        ['G1.png', 'G2.png', 'G3.png', 'G4.png']
      ),
      createProduct(
        'china-collar',
        'indigo-loom-china-collar',
        'Indigo Loom – China Collar',
        'Indigo Loom –China Collar',
        ['DSC5.png', 'DSC6.png', 'DSC7.png', 'DSC8.png']
      ),
      createProduct(
        'china-collar',
        'rosewood-loom-china-collar',
        'Rosewood Loom – China Collar',
        'Rosewood Loom –  China Collar',
        [
          'DSC12.png',
          'DSC13.png',
          'DSC14.png',
          'a4ba3396-3004-4e5c-8873-457770c7664e.png',
        ]
      ),
      createProduct(
        'china-collar',
        'sandstone-weave-china-collar',
        'Sandstone Weave – China Collar',
        'Sandstone Weave –  China Collar',
        [
          'DSC9.png',
          'DSC10.png',
          'DSC11.png',
          '418349ab-3b26-4e2c-8a07-a53f501b41fd.png',
        ]
      ),
    ],
  },
  {
    id: 'kids',
    title: 'LITTLE ONES, BIG STYLE',
    shortTitle: 'Kids Collection',
    eyebrow: 'Collection 03',
    buttonLabel: 'SHOP KIDS',
    path: '/collections/kids',
    coverImage: encodeURI('/images/Products/kids/Little Princess – Ball Gown/DSC_0900.JPG.jpeg'),
    coverAlt: 'Child model wearing the Little Princess – Ball Gown from Brown Panda Kids Collection',
    products: [
      createProduct(
        'kids',
        'little-princess-ball-gown',
        'Little Princess – Ball Gown',
        'Little Princess – Ball Gown',
        ['DSC_0900.JPG.jpeg', 'DSC_0912.JPG.jpeg']
      ),
      createProduct(
        'kids',
        'little-bloom-waistcoat-set',
        'Little Bloom – Waistcoat Set',
        'Little Bloom – Waistcoat Set',
        [
          'DSC_0772.JPG.jpeg',
          'DSC_0775.JPG.jpeg',
          'DSC_0777.JPG.jpeg',
          'DSC_0778.JPG.jpeg',
        ]
      ),
      createProduct(
        'kids',
        'little-ethnic-kids-set',
        'Little Ethnic – Kids Set',
        'Little Ethnic – Kids Set',
        [
          'DSC_0918.JPG.jpeg',
          'DSC_0919.JPG.jpeg',
          'DSC_0920.JPG.jpeg',
          'DSC_0921.JPG.jpeg',
        ]
      ),
      createProduct(
        'kids',
        'little-garden-kids-shirt',
        'Little Garden – Kids Shirt',
        'Little Garden – Kids Shirt',
        [
          'DSC_0782.JPG.jpeg',
          'DSC_0786.JPG.jpeg',
          'DSC_0791.JPG.jpeg',
          'DSC_0792.JPG.jpeg',
        ]
      ),
      createProduct(
        'kids',
        'little-hummingbird-kids-shirt',
        'Little Hummingbird – Kids Shirt',
        'Little Hummingbird – Kids Shirt',
        [
          'DSC_0751.JPG.jpeg',
          'DSC_0753.JPG.jpeg',
          'DSC_0753.JPG(1).jpeg',
          'DSC_0756.JPG.jpeg',
          'DSC_0759.JPG.jpeg',
        ]
      ),
      createProduct(
        'kids',
        'little-indigo-handloom-kids-shirt',
        'Little Indigo – Handloom Kids Shirt',
        'Little Indigo – Handloom Kids Shirt',
        [
          'DSC_0867.JPG.jpeg',
          'DSC_0869.JPG.jpeg',
          'DSC_0870.JPG.jpeg',
          'DSC_0870.JPG (1).jpeg',
          'DSC_0872.JPG.jpeg',
        ]
      ),
      createProduct(
        'kids',
        'little-ivory-cotton-kids-co-ord-set',
        'Little Ivory – Cotton Kids Co-ord Set',
        'Little Ivory – Cotton Kids Co-ord Set',
        [
          'DSC_0928.JPG.jpeg',
          'DSC_0930.JPG.jpeg',
          'DSC_0932.JPG.jpeg',
          'DSC_0933.JPG.jpeg',
        ]
      ),
      createProduct(
        'kids',
        'little-village-kids-shirt',
        'Little Village – Kids Shirt',
        'Little Village – Kids Shirt',
        [
          'DSC_0817.JPG.jpeg',
          'DSC_0820.JPG.jpeg',
          'DSC_0821.JPG.jpeg',
          'DSC_0821.JPG (1).jpeg',
          'DSC_0823.JPG.jpeg',
        ]
      ),
      createProduct(
        'kids',
        'sandstone-weave-handloom-kids-co-ord-set',
        'Sandstone Weave – Handloom Kids Co-ord Set',
        'Sandstone Weave – Handloom Kids Co-ord Set',
        [
          'DSC_0879.JPG.jpeg',
          'DSC_0880.JPG.jpeg',
          'DSC_0881.JPG.jpeg',
          'DSC_0882.JPG.jpeg',
        ]
      ),
      createProduct(
        'kids',
        'tortoise-tale-kids-shirt',
        'Tortoise Tale – Kids Shirt',
        'Tortoise Tale – Kids Shirt',
        [
          'DSC_0735.JPG (2).jpeg',
          'DSC_0740.JPG.jpeg',
          'DSC_0741.JPG.jpeg',
          'DSC_0743.JPG.jpeg',
        ]
      ),
      createProduct(
        'kids',
        'wild-bloom-kids-shirt',
        'Wild Bloom – Kids Shirt',
        'Wild Bloom – Kids Shirt',
        [
          'DSC_0759.JPG.jpeg',
          'DSC_0762.JPG.jpeg',
          'DSC_0767.JPG.jpeg',
          'DSC_0769.JPG.jpeg',
        ]
      ),
    ],
  },
];

export const ALL_PRODUCTS = COLLECTIONS.flatMap((col) => col.products);

export const COLLECTION_FILTERS = [
  { id: 'all', label: 'ALL' },
  { id: 'embroidered-shirts', label: 'EMBROIDERED SHIRTS' },
  { id: 'china-collar', label: 'CHINA COLLAR' },
  { id: 'kids', label: 'KIDS' },
];

export function parseProductPrice(priceStr) {
  const num = Number(String(priceStr || '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) && num > 0 ? num : 0;
}

export function sortAndFilterProducts(
  products,
  {
    productType = 'all',
    category = 'all',
    size = 'all',
    color = 'all',
    priceRange = 'all',
    sortBy = 'featured',
  } = {}
) {
  const filtered = products.filter((product) => {
    if (productType === 'adults' && product.productType !== 'Adults') return false;
    if (productType === 'kids' && product.productType !== 'Kids') return false;
    if (productType === 'shirts' && !product.isShirt) return false;
    if (category !== 'all' && product.collectionId !== category) return false;
    if (size !== 'all' && !(product.sizes || []).includes(size)) return false;
    if (color !== 'all' && product.color !== color) return false;

    const price = parseProductPrice(product.price);
    if (priceRange === 'under-1000' && price >= 1000) return false;
    if (priceRange === '1000-plus' && price < 1000) return false;
    return true;
  });

  if (sortBy === 'price-asc') {
    return [...filtered].sort((a, b) => parseProductPrice(a.price) - parseProductPrice(b.price));
  }
  if (sortBy === 'price-desc') {
    return [...filtered].sort((a, b) => parseProductPrice(b.price) - parseProductPrice(a.price));
  }
  if (sortBy === 'name-asc') {
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }
  return filtered;
}

export function getCollectionById(collectionId) {
  if (collectionId === 'adults') {
    const embroidered = COLLECTIONS.find((col) => col.id === 'embroidered-shirts');
    const chinaCollar = COLLECTIONS.find((col) => col.id === 'china-collar');
    const products = [
      ...(embroidered ? embroidered.products : []),
      ...(chinaCollar ? chinaCollar.products : []),
    ];
    return {
      id: 'adults',
      title: 'ALL ADULT PRODUCTS',
      shortTitle: 'All Adult Products',
      eyebrow: 'Adults Collection',
      buttonLabel: 'EXPLORE ADULTS',
      path: '/collections/adults',
      coverImage: embroidered?.coverImage || '',
      coverAlt: 'Brown Panda Adult Collection',
      products,
    };
  }
  return COLLECTIONS.find((col) => col.id === collectionId) || null;
}

export function getProductBySlug(collectionId, productSlug) {
  const collection = getCollectionById(collectionId);
  if (!collection) return null;
  const product = collection.products.find((p) => p.slug === productSlug) || null;
  return product ? { collection, product } : null;
}
