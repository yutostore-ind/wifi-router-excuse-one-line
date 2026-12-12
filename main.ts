// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping — Make.fun entry.
// Candidates considered (scored against the judge brief: router voice,
// funny first read with a sharp twist, concrete router detail, quotable,
// original — no stock password joke, no neighbour-microwave stock line):
// 1. 2:13 a.m. / 4,000-photo backup / TV "still watching" twist — winner:
//    specific time and numbers, router narrating its own walkout, quotable.
// 2. Blinking orange for help / doorbell livestreaming empty porch in 4K —
//    runner-up: strong blinking-light detail, slightly softer punchline.
// 3. 19 devices / smart toaster firmware / "I chose peace" — vivid count.
// 4. Orange Morse code / 27 devices / "small airport" — quotable, longer setup.
// 5. 23 devices streaming / blinking light filing for overtime.
// 6. Fridge, TV and a 2014 printer demanding 4K at once.
// 7. 31 devices, one dying antenna, basement full-bars expectation.
// 8. Concrete wall, metal fridge, closed door, retirement behind the TV.
// 9. Smart bulb, watch and bathroom scale all checking for updates.
// 10. Neighbour network with a stronger signal — too stock, dropped.
// Pairwise duels with position swap: 1 beat 2, 3 and 4 in both orders on
// criterion 2 (sharpest twist on first read) while keeping concrete detail.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I dropped you at 2:13 a.m. because your phone was backing up 4,000 photos and your TV kept asking if you were still watching — I wasn't, so I left.";

// Gate: one line of 1-200 characters, not only whitespace, no newline inside.
const MAX_ENTRY_CHARS = 200;
if (
  line.length < 1 ||
  line.length > MAX_ENTRY_CHARS ||
  !line.trim() ||
  line.includes("\n")
) {
  throw new Error(
    `entry line must be one line of 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
