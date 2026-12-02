import { readFile } from "node:fs/promises";
import { join, resolve, sep } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { galleryImage, type Composition } from "@/lib/compositions";
import { findPiece, pieceParams, previewSize } from "../shared";

export const dynamicParams = false;

export function generateStaticParams() {
  return pieceParams();
}

async function backgroundFor(piece: Composition) {
  const publicDir = join(process.cwd(), "public");
  const videoStill = piece.room.video?.replace(/\.[^/.]+$/, ".jpg");
  for (const source of [videoStill, piece.room.src, piece.cover.src, galleryImage]) {
    if (!source) continue;
    const file = resolve(publicDir, `.${source}`);
    if (!file.startsWith(`${publicDir}${sep}`)) continue;
    try {
      const artwork = sharp(file).autoOrient();
      const background = artwork.clone().resize(previewSize);
      if (source !== piece.cover.src) return { background: await background.jpeg().toBuffer() };

      const [blurred, cover] = await Promise.all([
        background.blur(28).modulate({ brightness: 0.54 }).jpeg().toBuffer(),
        artwork.resize({ width: 360, height: 482, fit: "inside" }).png().toBuffer({ resolveWithObject: true }),
      ]);
      return { background: blurred, cover };
    } catch { /* Try the next available still image. */ }
  }
  const background = await sharp({ create: { ...previewSize, channels: 3, background: "#202831" } }).jpeg().toBuffer();
  return { background };
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const piece = findPiece((await params).id);
  if (!piece) return new Response(null, { status: 404 });

  const [{ background, cover }, font] = await Promise.all([
    backgroundFor(piece),
    readFile(join(process.cwd(), "lib/share-title.woff")),
  ]);
  const titleSize = Math.max(48, Math.min(88, 2200 / Array.from(piece.title).length));
  const overlay = new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      justifyContent: cover ? "center" : "flex-end", padding: cover ? "0 72px" : "0 72px 64px", color: "#f3f6f8",
      backgroundImage: cover
        ? "linear-gradient(90deg, rgba(11, 15, 20, .76), rgba(11, 15, 20, .22))"
        : "linear-gradient(180deg, rgba(11, 15, 20, 0) 26%, rgba(11, 15, 20, .88) 100%)",
    }}>
      <div style={{ maxWidth: cover ? 640 : previewSize.width - 144, fontFamily: "Tvorneido", fontSize: titleSize, lineHeight: 1.06 }}>{piece.title}</div>
    </div>,
    { ...previewSize, fonts: [{ name: "Tvorneido", data: font, weight: 400, style: "normal" }] },
  );
  const layers: sharp.OverlayOptions[] = [{ input: Buffer.from(await overlay.arrayBuffer()) }];
  if (cover) layers.push({
    input: cover.data,
    left: previewSize.width - cover.info.width - 72,
    top: Math.floor((previewSize.height - cover.info.height) / 2),
  });
  const image = await sharp(background)
    .composite(layers)
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(image), { headers: { "Content-Type": "image/jpeg" } });
}
