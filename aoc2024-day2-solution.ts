/**
 * Advent of Code 2024 - Day 2: Red-Nosed Reports
 * Solution by Justin Greeno — github.com/JustinGreeno
 *
 * ─── PROBLEM SUMMARY ────────────────────────────────────────────────────────
 *
 * A "report" is a list of numbers called levels.
 *
 * PART 1 — A report is SAFE if:
 *   1. All levels are either strictly increasing OR strictly decreasing
 *   2. Any two adjacent levels differ by at least 1 and at most 3
 *
 * PART 2 — "Problem Dampener" rule:
 *   A report is ALSO safe if removing exactly ONE level from it
 *   would make it pass the Part 1 safety rules.
 *
 * ────────────────────────────────────────────────────────────────────────────
 */

import * as fs from "fs";

// ── Parse input ───────────────────────────────────────────────────────────────
// Converts raw puzzle text into a 2D array of numbers.
// Each line becomes one report, each space-separated value becomes a level.
function parseInput(input: string): number[][] {
  return input
    .trim()
    .split("\n")
    .map((line) => line.trim().split(/\s+/).map(Number));
}

// ── PART 1: Check if a single report is safe ─────────────────────────────────
// Strategy:
//   - Determine direction from the very first pair (increasing or decreasing)
//   - Walk through every adjacent pair and verify:
//     a) Direction is consistent throughout
//     b) The absolute difference is between 1 and 3 inclusive
function isSafe(report: number[]): boolean {
  if (report.length < 2) return true;

  const firstDiff = report[1] - report[0];

  // A difference of zero means flat — immediately unsafe
  if (firstDiff === 0) return false;

  const increasing = firstDiff > 0;

  for (let i = 1; i < report.length; i++) {
    const diff = report[i] - report[i - 1];

    // Direction must stay consistent
    if (increasing && diff <= 0) return false;
    if (!increasing && diff >= 0) return false;

    // Step size must be between 1 and 3
    if (Math.abs(diff) < 1 || Math.abs(diff) > 3) return false;
  }

  return true;
}

// ── PART 2: Check if a report is safe WITH the Problem Dampener ──────────────
// The Problem Dampener allows us to remove exactly ONE level from an unsafe
// report to see if it becomes safe.
//
// Strategy:
//   - First check if the report is already safe (no removal needed)
//   - If not, try removing each level one at a time and check if any
//     resulting sub-array passes the isSafe check
//   - If ANY single removal produces a safe report, it counts as safe
//
// Why this works:
//   We do not know which level is the "bad" one, so we brute-force
//   all possibilities. With short reports (typically ~5 levels) this
//   is extremely fast — O(n^2) at worst but n is tiny.
function isSafeWithDampener(report: number[]): boolean {
  // Already safe — no removal needed
  if (isSafe(report)) return true;

  // Try removing each level at index i and test the remaining report
  for (let i = 0; i < report.length; i++) {
    // Build a new array with the element at index i removed
    const modified = [...report.slice(0, i), ...report.slice(i + 1)];
    if (isSafe(modified)) return true;
  }

  // No single removal fixed it
  return false;
}

// ── Part 1: Count reports that are safe without any dampening ─────────────────
function part1(reports: number[][]): number {
  return reports.filter(isSafe).length;
}

// ── Part 2: Count reports that are safe with the Problem Dampener ─────────────
function part2(reports: number[][]): number {
  return reports.filter(isSafeWithDampener).length;
}

// ── Run on example data ───────────────────────────────────────────────────────
const exampleInput = `7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9`;

const reports = parseInput(exampleInput);

console.log("=== Example Reports ===\n");
reports.forEach((r, i) => {
  const safe1 = isSafe(r);
  const safe2 = isSafeWithDampener(r);
  console.log(
    `Report ${i + 1}: [${r.join(", ")}]` +
    `  |  Part 1: ${safe1 ? "SAFE  " : "UNSAFE"}` +
    `  |  Part 2: ${safe2 ? "SAFE" : "UNSAFE"}`
  );
});

console.log(`\nPart 1 - Safe reports (no dampener): ${part1(reports)}`);
console.log(`Part 2 - Safe reports (with dampener): ${part2(reports)}`);

// ── Run on real puzzle input if input.txt exists ──────────────────────────────
if (fs.existsSync("input.txt")) {
  const fileInput = fs.readFileSync("input.txt", "utf-8");
  const fileReports = parseInput(fileInput);
  console.log(`\n=== Real Puzzle Input ===`);
  console.log(`Part 1 - Safe reports (no dampener): ${part1(fileReports)}`);
  console.log(`Part 2 - Safe reports (with dampener): ${part2(fileReports)}`);
}
