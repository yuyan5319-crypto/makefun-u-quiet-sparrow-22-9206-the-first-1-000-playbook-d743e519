// The First $1,000 Playbook — make.fun entry
// Writes one short plan (<= 900 characters) to /output/entry.txt:
// how a newcomer makes $1,000 in the first week with an AI agent.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = [
  "Day 1: pick one offer — an AI missed-call text-back bot for local service businesses (dentists, salons, plumbers).",
  "Your agent lists 200 businesses in your city with no online booking, then writes each owner a 3-line email naming their business and offering a 10-minute demo.",
  "Days 2-3: send 200 emails; expect 20 replies and book 10 calls.",
  "Days 4-5: demo live on each call — the bot texts back a missed call in 30 seconds — and close at $250 setup, paid by card before you build.",
  "Your agent builds each bot in under an hour; if replies run low, repeat the email batch once on day 5 — the plan still lands by day 7.",
  "Days 6-7: deliver 5 bots.",
  "Math: 5 x $250 = $1,250, minus Stripe's 2.9% ($36) = $1,214 in your account — $1,000 even if one client refunds.",
  "Startup cost: $0, free tiers and your own Gmail.",
  "First action today: tell your agent to list 50 dentists near you with no booking page.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
