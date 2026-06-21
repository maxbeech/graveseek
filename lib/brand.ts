// Brand constants — the single source of truth for colour and the logo mark.
// GraveSeek is set like a lapidary archive: cool limestone paper, slate ink,
// a verdigris-green accent (aged bronze plaques) and a soft brass highlight.
// Tailwind utilities cover the DOM; raw hex lives here for the OG image, the
// favicon (Satori) and any SVG fills computed in JS.

export const COLOR = {
  ink950: "#101413",
  ink900: "#1a201e",
  ink800: "#272f2c",
  ink700: "#37413d",
  ink600: "#4b5651",
  ink500: "#626d68",
  ink400: "#828c87",
  ink300: "#a7afaa",
  ink200: "#cdd2ce",
  ink100: "#e2e6e2",
  ink50: "#eef1ee",

  // Moss — verdigris / aged bronze. Links, structure, accents.
  moss700: "#1f4036",
  moss600: "#2a5446",
  moss500: "#356a58",
  moss400: "#4d8472",
  moss300: "#7ba797",
  moss200: "#abc8bd",
  moss100: "#d3e2dc",
  moss50: "#e9f1ee",

  // Brass — warm metallic. Reserved for highlights, the Pro tier and the mark.
  brass600: "#8a6a2f",
  brass500: "#a8843e",
  brass400: "#c0a05f",
  brass300: "#d6bd8c",
  brass100: "#ecddbe",

  paper: "#f4f2ea",
  stone: "#e7e3d6",
  white: "#ffffff",
} as const;

// Logo geometry (32×32 viewBox): a rounded-top headstone bearing an engraved
// rule and a small inlaid plaque — the product's subject, drawn as its mark.
export const MARK = {
  viewBox: "0 0 32 32",
  // Headstone silhouette: rounded top, flat base.
  stone: "M9 27 L9 14 C9 8.5 13 6 16 6 C19 6 23 8.5 23 14 L23 27 Z",
  // Engraved horizontal rule near the top.
  rule: "M11.5 13.5 L20.5 13.5",
  // Inlaid plaque (the record).
  plaque: "M12.2 16.4 L19.8 16.4 L19.8 23.4 L12.2 23.4 Z",
} as const;
