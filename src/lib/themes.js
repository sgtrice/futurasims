export const THEME_GROUPS = [
  {
    key: "building",
    label: "Building themes",
    code: "BLD",
    themes: [
      { value: "modern", label: "Modern" },
      { value: "cyberpunk", label: "Cyberpunk" },
      { value: "coastal", label: "Coastal" },
      { value: "cozy", label: "Cozy" },
    ],
  },
  {
    key: "cas",
    label: "CAS themes",
    code: "CAS",
    themes: [
      { value: "streetwear", label: "Streetwear" },
      { value: "glam", label: "Glam" },
      { value: "vintage", label: "Vintage" },
      { value: "futuristic", label: "Futuristic" },
    ],
  },
];

export const ALL_THEMES = THEME_GROUPS.flatMap((group) => group.themes);

export function themeLabel(value) {
  const found = ALL_THEMES.find((theme) => theme.value === value);
  return found ? found.label : value;
}

export function themeGroup(value) {
  const found = THEME_GROUPS.find((group) => group.themes.some((theme) => theme.value === value));
  return found ? found.key : "";
}