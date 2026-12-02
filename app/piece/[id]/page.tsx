import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompositionBrowser } from "@/components/composition-browser";
import { compositionPath, compositionPreviewPath, compositionTitle } from "@/lib/composition-links";
import { findPiece, pieceParams, previewSize } from "./shared";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return pieceParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const piece = findPiece((await params).id);
  if (!piece) notFound();

  const path = compositionPath(piece.id);
  const description = [piece.ensemble, piece.year, piece.duration].filter(Boolean).join(" · ") || "A composition by Alex Goodhart.";
  const image = { url: compositionPreviewPath(piece.id), alt: piece.title, type: "image/jpeg", ...previewSize };

  return {
    title: compositionTitle(piece.title),
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: "Alex Goodhart", title: piece.title, description, images: [image] },
    twitter: { card: "summary_large_image", title: piece.title, description, images: [image] },
  };
}

export default async function PiecePage({ params }: Props) {
  const piece = findPiece((await params).id);
  if (!piece) notFound();
  return <CompositionBrowser initialRoomId={piece.id} />;
}
