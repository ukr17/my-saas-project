import { connectMongo, Plan } from "@proagency/server";
import { PLANS } from "@proagency/billing";

async function main() {
  await connectMongo();

  for (const plan of Object.values(PLANS)) {
    await Plan.updateOne(
      { code: plan.code },
      {
        $set: {
          code: plan.code,
          name: plan.name,
          monthlyPriceInr: plan.monthlyPriceInr,
          trialDays: plan.trialDays,
          limits: plan.limits
        }
      },
      { upsert: true }
    );
  }

  // eslint-disable-next-line no-console
  console.log("Seeded plans:", Object.keys(PLANS));
  process.exit(0);
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});

