import assert from "node:assert/strict";
import test from "node:test";
import { movementProblem } from "./movements.ts";

test("existing recordings and ordered movements can be saved", () => {
  assert.equal(movementProblem({ audio: "/full.mp3" }), undefined);
  assert.equal(movementProblem({ audio: "/full.mp3", movements: [{ title: "Prelude", start: 0 }, { title: "Finale", start: 90.5 }] }), undefined);
  assert.equal(movementProblem({ movements: [{ title: "Prelude", audio: "/prelude.mp3" }, { title: "Finale", audio: "/finale.mp3" }] }), undefined);
});

test("the editor cannot save incomplete or ambiguous movements", () => {
  assert.match(movementProblem({ movements: [{ title: "Prelude", start: 0 }] }) ?? "", /Choose a recording/);
  assert.match(movementProblem({ audio: "/full.mp3", movements: [{ title: "Prelude", start: 0 }, { title: "Finale", start: 0 }] }) ?? "", /after the previous movement/);
  assert.match(movementProblem({ movements: [{ title: "Prelude", audio: "" }] }) ?? "", /needs a recording/);
});
