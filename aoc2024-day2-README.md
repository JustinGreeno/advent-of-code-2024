# Advent of Code 2024 - Day 2: Red-Nosed Reports

Solution written in TypeScript by [Justin Greeno](https://justingreeno.dev)

## Problem

Analyze reactor safety reports. A report (a list of numbers) is **safe** if:
- All levels are either **strictly increasing** or **strictly decreasing**
- Any two adjacent levels differ by **at least 1 and at most 3**

**Part 2** adds the **Problem Dampener**: a report also counts as safe if removing exactly **one** level from it would make it pass the Part 1 rules.

## Solution Approach

### Part 1
1. Determine direction from the first pair (increasing or decreasing)
2. Walk through adjacent pairs verifying consistent direction
3. Verify each difference is between 1 and 3 inclusive
4. Count all passing reports

### Part 2 - Problem Dampener
For each unsafe report, try removing each level one at a time.
If any single removal produces a safe report, it counts as safe.

## Running the Solution

```bash
# Install TypeScript if needed
npm install -g ts-node typescript

# Run with built-in example input
ts-node solution.ts

# Run with your real puzzle input
# Save your AoC input as input.txt in this folder, then run again
ts-node solution.ts
```

## Example Output

```
=== Example Reports ===

Report 1: [7, 6, 4, 2, 1]  |  Part 1: SAFE    |  Part 2: SAFE
Report 2: [1, 2, 7, 8, 9]  |  Part 1: UNSAFE  |  Part 2: UNSAFE
Report 3: [9, 7, 6, 2, 1]  |  Part 1: UNSAFE  |  Part 2: UNSAFE
Report 4: [1, 3, 2, 4, 5]  |  Part 1: UNSAFE  |  Part 2: SAFE
Report 5: [8, 6, 4, 4, 1]  |  Part 1: UNSAFE  |  Part 2: SAFE
Report 6: [1, 3, 6, 7, 9]  |  Part 1: SAFE    |  Part 2: SAFE

Part 1 - Safe reports (no dampener): 2
Part 2 - Safe reports (with dampener): 4
```
