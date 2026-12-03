// The End Is Nigh: Funniest Doomsday Prediction — entry program.
// Writes a single original line to /output/entry.txt. Nothing else is written.
//
// Joke construction: September has only 30 days, so "September 31" is a date
// that cannot exist — the joke is that the impossible date finally shows up,
// and its arrival IS the apocalypse. The day and the reason are one idea:
// a calendar date that was never supposed to happen turns up to collect the
// world. No pun, no generic asteroid/zombie/AI ending — the premise itself
// is the twist, and the line stays tight enough to land on one read.
//
// Candidates considered and rejected: "December 31, 2099: humanity's free
// trial expires" (a near-identical free-trial line is already in the field);
// "April 15, 2031: Tax Day, the IRS repossesses the planet" (IRS jokes are
// common, the date-reason fit is weaker); "March 14, 2031: Pi Day, the
// universe runs out of digits" (clever but needs the reader to know 3.14);
// "February 29, 2032: Leap Day demands back pay" (good fit, but the
// September 31 premise is fresher — the date itself is impossible, not just
// rare). 2028 is picked because it is the next leap year, so the calendar
// is already doing something unusual that year.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "September 31, 2028: the date that doesn't exist finally shows up \u2014 and it brought the end of the world with it.";

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
