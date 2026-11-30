import type { Composition } from "./compositions";

export type Movement = { title: string } & (
  { start?: number; audio?: never } | { audio: string; start?: never }
);

export const hasRecording = (piece: Composition) => !!piece.audio || !!piece.movements?.some(movement => movement.audio);

export function movementProblem({ audio, movements }: Pick<Composition, "audio" | "movements">): string | undefined {
  if (movements === undefined) return;
  if (!Array.isArray(movements)) return "Movements must be a list";
  if (!movements.length) return;

  const files = movements[0]?.audio !== undefined;
  if (!files && (typeof audio !== "string" || !audio.trim())) return "Choose a recording for the movement starts";
  let lastStart = -1;
  for (const [index, movement] of movements.entries()) {
    const label = `Movement ${index + 1}`;
    if (typeof movement?.title !== "string" || !movement.title.trim()) return `${label} needs a title`;
    if (files) {
      if (typeof movement.audio !== "string" || !movement.audio.trim()) return `${label} needs a recording`;
      if (movement.start !== undefined) return `${label} has both a recording and a start time`;
    } else {
      if (movement.audio !== undefined) return "Choose one recording setup for all movements";
      const { start } = movement;
      if (typeof start !== "number" || !Number.isFinite(start) || start < 0) return `${label} needs a start time of zero or more`;
      if (start <= lastStart) return `${label} must start after the previous movement`;
      lastStart = start;
    }
  }
}
