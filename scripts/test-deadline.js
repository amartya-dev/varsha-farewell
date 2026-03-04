// Simple script to test the date logic
const DEADLINE = new Date("2026-03-06T16:00:00+05:30").getTime();

// Define some test scenarios
const tests = [
  { name: "Now (March 5)", time: new Date().getTime() },
  {
    name: "March 5, 8 PM IST",
    time: new Date("2026-03-05T20:00:00+05:30").getTime(),
  },
  {
    name: "March 6, 12 PM IST",
    time: new Date("2026-03-06T12:00:00+05:30").getTime(),
  },
  {
    name: "March 6, 3:59 PM IST",
    time: new Date("2026-03-06T15:59:00+05:30").getTime(),
  },
  {
    name: "March 6, 4:00 PM IST (Deadline)",
    time: new Date("2026-03-06T16:00:00+05:30").getTime(),
  },
  {
    name: "March 6, 4:01 PM IST",
    time: new Date("2026-03-06T16:01:00+05:30").getTime(),
  },
  {
    name: "March 7, 9 AM IST",
    time: new Date("2026-03-07T09:00:00+05:30").getTime(),
  },
];

console.log(`Deadline is set to: ${new Date(DEADLINE).toString()}`);
console.log("--------------------------------------------------");

tests.forEach((test) => {
  const isPast = test.time >= DEADLINE;
  console.log(
    `[${test.name}] Is Past Deadline? ${isPast ? "✅ YES (Form Hidden)" : "❌ NO (Form Shown)"}`,
  );
});
