import cron from "node-cron";
import jwt from "jsonwebtoken";

const runMetricsInterval = async () => {
  console.log("Running task 20 seconds metrics interval");

  await fetch(
    `${process.env.NEXT_PUBLIC_URL || "http://localhost:3000"}/api/cron/20-seconds-metrics-interval`,
    {
      method: "GET",
    }
  );

  console.log("20 seconds metrics interval executed");
};

// every 20 seconds
cron.schedule("*/10 * * * * *", async () => {
  await runMetricsInterval();
});

const runChatInterval = async () => {
  console.log("Running task every 3 minutes");

  await fetch(
    `${process.env.NEXT_PUBLIC_URL || "http://localhost:3000"}/api/cron/3-minutes-run-interval`,
    {
      method: "GET",
    }
  );
};

// every 3 minutes
cron.schedule("*/3 * * * *", async () => {
  await runChatInterval();
});

await runChatInterval();
