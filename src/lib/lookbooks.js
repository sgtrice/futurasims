const BASE = "https://media.base44.com/images/public/6b2bed589a0851e8a83bf6c2";

// The four CAS lookbooks shown as icons on the gallery page.
export const LOOKBOOKS = [
  {
    key: "fantasy",
    label: "Fantasy",
    code: "LB_01",
    icon: `${BASE}/21110e275fc98c0147929ba3850971fc_generated_image.png`,
    blurb: "Something inspiring about fantasy worlds and imaginative designs.",
  },
  {
    key: "futuristic",
    label: "Futuristic",
    code: "LB_02",
    icon: `${BASE}/c0fdd6f6cd512fb423b854c7b7acf4a1_generated_image.png`,
    blurb: "Chrome, holo-trim and neon couture for the next century.",
  },
  {
    key: "throwback",
    label: "Throwback",
    code: "LB_03",
    icon: `${BASE}/21110e275fc98c0147929ba3850971fc_generated_image.png`,
    blurb: "Retro cuts pulled straight out of the archive.",
  },
  {
    key: "alien",
    label: "Alien",
    code: "LB_04",
    icon: `${BASE}/e68a8c1f71e1ad220ebd47c4b59bec87_generated_image.png`,
    blurb: "Not from this world.",
  },
  {
    key: "luxury",
    label: "Luxury",
    code: "LB_05",
    icon: `${BASE}/fd8d3e9e8aa07affad56bc34309d86d5_generated_image.png`,
    blurb: "Statement eveningwear with the sharpest tailoring in the save.",
  },
  {
    key: "preppy",
    label: "Preppy",
    code: "LB_06",
    icon: `${BASE}/fd8d3e9e8aa07affad56bc34309d86d5_generated_image.png`,
    blurb: "Classic collegiate-inspired looks with a modern twist.",
  },
  {
    key: "streetwear",
    label: "Streetwear",
    code: "LB_07",
    icon: `${BASE}/fd8d3e9e8aa07affad56bc34309d86d5_generated_image.png`,
    blurb: "Urban-inspired casual looks with a contemporary edge.",
  },
  {
    key: "country",
    label: "Country",
    code: "LB_08",
    icon: `${BASE}/fd8d3e9e8aa07affad56bc34309d86d5_generated_image.png`,
    blurb: "Rural-inspired casual looks with a contemporary edge.",
  },
  {
    key: "oldmoney",
    label: "Old Money",
    code: "LB_09",
    icon: `${BASE}/fd8d3e9e8aa07affad56bc34309d86d5_generated_image.png`,
    blurb: "Timeless elegance and refined style associated with old money aesthetics.",
  },
  {
    key: "emo_goth",
    label: "Emo/Goth",
    code: "LB_10",
    icon: `${BASE}/fd8d3e9e8aa07affad56bc34309d86d5_generated_image.png`,
    blurb: "Dark, moody aesthetics with a rebellious edge.",
  },
  {
    key: "cultural",
    label: "Cultural",
    code: "LB_11",
    icon: `${BASE}/fd8d3e9e8aa07affad56bc34309d86d5_generated_image.png`,
    blurb: "Traditional and contemporary cultural attire from around the world.",
  },
  {
    key: "townies",
    label: "Townies",
    code: "LB_12",
    icon: `${BASE}/fd8d3e9e8aa07affad56bc34309d86d5_generated_image.png`,
    blurb: "Casual, everyday looks inspired by townie style.",
  },
];

export function lookbookLabel(value) {
  const found = LOOKBOOKS.find((lookbook) => lookbook.key === value);
  return found ? found.label : value;
}


const IMAGEBASE = `${import.meta.env.BASE_URL}images/cas`;

export const CASOUTFITS = [
  {
    name: "Enchanted Realm",
    theme: "fantasy",
    image: `${IMAGEBASE}/Blue-Purple Alien Lookbook Portrait.png`,
    description: "A fantastical look with imaginative designs and otherworldly elements.",
    items: [
      {
        piece: "Designer evening dress",
        pack: "Luxury Living",
      },
      {
        piece: "Gold accessories",
        pack: "Opulent Accessories",
      },
    ],
    download_url: "",
    order: 1,
  },
  {
    name: "Cyber Glow",
    theme: "futuristic",
    image: `${IMAGEBASE}/Neon Bubblegum Cyber Lookbook.png`,
    description: "A bold futuristic look with glowing accents and sleek silhouettes.",
    items: [
      {
        piece: "Neon jacket",
        pack: "Cyber Style Collection",
      },
      {
        piece: "Techwear pants",
        pack: "Future Fashion Pack",
      },
      {
        piece: "Platform boots",
        pack: "Urban Nights",
      },
    ],
    download_url: "",
    order: 2,
  },
  {
    name: "Neon Dream",
    theme: "throwback",
    image: `${IMAGEBASE}/Neon Arcade Look Book.png`,
    description: "A bold futuristic look with glowing accents and sleek silhouettes.",
    items: [
      {
        piece: "Neon jacket",
        pack: "Cyber Style Collection",
      },
      {
        piece: "Techwear pants",
        pack: "Future Fashion Pack",
      },
      {
        piece: "Platform boots",
        pack: "Urban Nights",
      },
    ],
    download_url: "",
    order: 3,
  },
  {
    name: "Purple Alien",
    theme: "alien",
    image: `${IMAGEBASE}/Galactic Couture Lookbook.png`,
    description: "Earthy textures and out of this world designs.",
    items: [
      {
        piece: "Botanical top",
        pack: "Eco Future Collection",
      },
      {
        piece: "Organic linen trousers",
        pack: "Green Living Pack",
      },
    ],
    download_url: "",
    order: 4,
  },
  {
    name: "Golden Hour",
    theme: "luxury",
    image: `${IMAGEBASE}/Gold and Black Luxury Lookbook.png`,
    description: "An elegant luxury look with refined details and rich tones.",
    items: [
      {
        piece: "Designer evening dress",
        pack: "Luxury Living",
      },
      {
        piece: "Gold accessories",
        pack: "Opulent Accessories",
      },
    ],
    download_url: "",
    order: 5,
  },
  {
    name: "Campus Classic",
    theme: "preppy",
    image: `${IMAGEBASE}/Campus Look Book Cover.png`,
    description: "A preppy campus-inspired look with collegiate details and classic styling.",
    items: [
      {
        piece: "Blazer and pleated skirt",
        pack: "Campus Classics",
      },
      {
        piece: "Loafers and knee-high socks",
        pack: "Campus Essentials",
      },
    ],
    download_url: "",
    order: 6,
  },
  {
    name: "Urban Vibes",
    theme: "streetwear",
    image: `${IMAGEBASE}/Urban Streetwear Look Book.png`,
    description: "A trendy streetwear look with urban-inspired details and casual vibes.",
    items: [
      {
        piece: "Oversized hoodie",
        pack: "Urban Essentials",
      },
      {
        piece: "Chunky sneakers",
        pack: "Streetwear Staples",
      },
    ],
    download_url: "",
    order: 7,
  },
  {
    name: "Retro Revival",
    theme: "country",
    image: `${IMAGEBASE}/Golden Ranch Lookbook.png`,
    description: "A nostalgic look inspired by vintage streetwear.",
    items: [
      {
        piece: "Vintage graphic tee",
        pack: "Retro Essentials",
      },
      {
        piece: "High-waisted jeans",
        pack: "Classic Denim Collection",
      },
    ],
    download_url: "",
    order: 8,
  },
  {
    name: "Elegant Evening",
    theme: "oldmoney",
    image: `${IMAGEBASE}/Elegant Look Book Portrait.png`,
    description: "A refined old money look characterized by timeless elegance and understated luxury.",
    items: [
      {
        piece: "Designer evening dress",
        pack: "Luxury Living",
      },
      {
        piece: "Gold accessories",
        pack: "Opulent Accessories",
      },
    ],
    download_url: "",
    order: 9,
  },
  {
    name: "Golden Hour",
    theme: "emo_goth",
    image: `${IMAGEBASE}/Gothic Look Book Portrait.png`,
    description: "A dark and moody emo/goth look with edgy details and dramatic flair.",
    items: [
      {
        piece: "Designer evening dress",
        pack: "Luxury Living",
      },
      {
        piece: "Gold accessories",
        pack: "Opulent Accessories",
      },
    ],
    download_url: "",
    order: 10,
  },
  {
    name: "Golden Hour",
    theme: "cultural",
    image: `${IMAGEBASE}/Joyful Trio Look Book Cover.png`,
    description: "A culturally inspired look featuring traditional attire and rich heritage.",
    items: [
      {
        piece: "Designer evening dress",
        pack: "Luxury Living",
      },
      {
        piece: "Gold accessories",
        pack: "Opulent Accessories",
      },
    ],
    download_url: "",
    order: 11,
  },
  {
    name: "Golden Hour",
    theme: "townies",
    image: `${IMAGEBASE}/Tropical Art Deco Fashion Lookbook (1).png`,
    description: "A casual townie-inspired look with everyday style and comfort.",
    items: [
      {
        piece: "Designer evening dress",
        pack: "Luxury Living",
      },
      {
        piece: "Gold accessories",
        pack: "Opulent Accessories",
      },
    ],
    download_url: "",
    order: 12,
  },
];