const piecePath = (id: string) => `/piece/${encodeURIComponent(id)}`;

export const siteOrigin = "https://alexgoodh.art";
export const galleryTitle = "Alex Goodhart – Composition Gallery";
export const compositionTitle = (title: string) => `${title} – Alex Goodhart`;

export const compositionPath = (id: string) =>
  `${piecePath(id)}${process.env.NEXT_PUBLIC_FIREBASE_HOSTING === "1" ? "/" : ""}`;

export const compositionPreviewPath = (id: string) => `${piecePath(id)}/preview.jpg`;
