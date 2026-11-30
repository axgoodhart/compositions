// Everything the page shows lives in lib/catalog.json. Edit it visually at http://localhost:3000/editlive while `npm run dev` runs.
// Files inside public/ use a URL without "public": public/media/covers/raven.webp -> /media/covers/raven.webp. `npm run media` files them by piece.
import catalog from "./catalog.json";
import type { CoverDoc } from "./cover-doc";
import type { Movement } from "./movements";

// ==== FIELDS ====
export type Catalog = { settings: Settings; compositions: Composition[] };
export type Settings = {
  introCooldownHours: number; // hours between intro videos per piece and browser; 0 = every time
  homeId: string; // piece selected on load and when clicking the wordmark / home
  galleryImage: string; // backdrop behind the scrolling covers
};
export type Composition = {
  id: string; // unique; letters, numbers, dashes
  title: string; // the display lines joined; used in labels and captions
  lines: string[]; // title as display lines
  year: string;
  place: string;
  ensemble: string;
  duration: string;
  players?: number; // number of performers; drives the "players" sort, not shown
  hidden?: boolean; // kept in the editor, left off the site
  audio?: string; // recording for the in-room player; omit for no player
  movements?: Movement[];
  score?: string; // PDF for the in-room score reader; omit for no score button
  cover: Cover;
  room: Room;
  intro?: Intro; // omit for no video
};
export type Cover = {
  src: string;
  doc?: CoverDoc; // the generated document behind src, so it can be edited again
  saved?: CoverDoc[]; // variants kept in the cover studio
  size?: string; // CSS background-size; default cover
  position?: string; // CSS background-position; default center
  filter?: string; // CSS filter, e.g. "grayscale(1)"; default none
};
export type Room = {
  src?: string; // background image; omit for gradients only
  video?: string; // silent loop over the room background, using the room's fit, zoom, position and filter
  html?: string; // full-room HTML page above the image and beneath the room video
  overlay?: string; // CSS gradient layers drawn over the room background
  fit?: "cover" | "contain" | "stretch"; // cover fills the room, contain shows the whole image, both keep its proportions; stretch does not; default cover
  zoom?: number; // scale on top of fit; default 1
  position?: string; // CSS object-position of the image; default center
  color?: string; // CSS color behind everything; default #080d15
  filter?: string; // CSS filter on the room background; default none
};
export type Intro = {
  src: string;
  start?: number; // seconds into the file; default 0
  play: number; // seconds on screen
  speed?: number; // playback rate; 1 = normal, 0.5 = half, 2 = double
  delay?: number; // seconds after entering before the video appears; default 0
  fade?: number; // seconds the last frame takes to dissolve into the room; default 0.4
  fit?: "cover" | "contain"; // default cover
  zoom?: number; // scale on top of fit; default 1
  position?: string; // CSS object-position; default center
  filter?: string; // CSS filter; default none
  overlay?: string; // CSS color or gradient over the video; default none
};

export function roomFramingSource(room?: Room): string | undefined {
  return room?.video || (room?.html ? undefined : room?.src);
}

// ==== DATA ====
const data = catalog as unknown as Catalog;
export const { introCooldownHours, homeId, galleryImage } = data.settings;
export const compositions = data.compositions;
