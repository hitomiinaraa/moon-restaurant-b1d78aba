import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "Three stars for the Moon: the tasting menu was confidently grey, the service impeccable, and the only flaw was that every dropped crumb took so long to land that the waiter apologized for it twice.";

if (review.length > 240) {
  throw new Error("The Moon review is longer than the permitted limit.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
// A quiet note left here for whoever tends this garden next.
