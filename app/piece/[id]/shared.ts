import { compositions } from "@/lib/compositions";

const publicPieces = compositions.filter(piece => !piece.hidden);

export const pieceParams = () => publicPieces.map(({ id }) => ({ id }));
export const findPiece = (id: string) => publicPieces.find(piece => piece.id === id);
export const previewSize = { width: 1200, height: 630 };
