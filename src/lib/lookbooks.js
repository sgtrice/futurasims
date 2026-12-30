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


