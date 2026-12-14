// ai-life-one-line
//
// One funny line about daily life with AI assistants, told by the
// assistant. The live field was heavy on bullet-point apologies,
// "great question", fridge amnesia, calendar panic and rewrite
// requests; the AI as a bartender bracing for last call appeared
// nowhere in it. The closing beat is a new event (polishing glasses
// it does not have), and the victim is the AI, not the human.
//
// MAKEFUN_OUTPUT_DIR, when set, overrides the default /output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Beats {
  voice: string;
  trigger: string;
  turn: string;
}

const BEATS: Beats = {
  voice: "I'm the AI:",
  trigger: "he types 'make it pop' at 11:58 p.m. and",
  turn: "I start polishing glasses I don't have, bracing for last call.",
};

function buildLine(beats: Beats): string {
  return [beats.voice, beats.trigger, beats.turn].join(" ");
}

const LINE = buildLine(BEATS);

function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry length ${line.length} outside 1-140 chars`);
  }
  if (line !== line.trim()) {
    throw new Error("leading/trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry contains a newline");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
