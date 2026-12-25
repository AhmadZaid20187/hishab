// Creates the demo user, or finds it, and gives it fresh sample data: 60
// transactions over the last 6 months, and 3 budgets for each month.
// Safe to run more than once. It only touches the demo user's data.
// Run it again after changing DEMO_PASSWORD, to change it in the database too.
//
//   node --env-file=.env.local scripts/seed-demo.mjs

import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { DEMO_NAME, refreshDemoData } from "../src/lib/demo-data.js";
import { client, db } from "../src/lib/db.js";

try {
  const email = process.env.DEMO_EMAIL?.trim().toLowerCase();
  const password = process.env.DEMO_PASSWORD;
  if (!email || !password) throw new Error("Set DEMO_EMAIL and DEMO_PASSWORD first.");

  await client.connect();
  // The same database and password rules as src/lib/auth.js, which can't run
  // outside Next.js. autoSignIn is off, so no login record is made.
  const auth = betterAuth({
    database: mongodbAdapter(db, { client }),
    baseURL: process.env.BETTER_AUTH_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    emailAndPassword: { enabled: true, autoSignIn: false },
  });
  const { internalAdapter, password: hasher } = await auth.$context;

  let user = (await internalAdapter.findUserByEmail(email))?.user;
  if (!user) {
    await auth.api.signUpEmail({ body: { name: DEMO_NAME, email, password } });
    user = (await internalAdapter.findUserByEmail(email)).user;
    console.log("Demo user created.");
  } else if (user.name !== DEMO_NAME) {
    throw new Error("DEMO_EMAIL belongs to a normal account. Use another email. Nothing was changed.");
  } else {
    const accounts = await internalAdapter.findAccounts(user.id);
    const hash = accounts.find((account) => account.providerId === "credential")?.password;
    if (!hash || !(await hasher.verify({ hash, password }))) {
      await internalAdapter.updatePassword(user.id, await hasher.hash(password));
      console.log("Demo password changed.");
    }
    console.log("Demo user found.");
  }

  await refreshDemoData(user, { force: true });
  const count = (name) => db.collection(name).countDocuments({ userId: user.id });
  console.log(`Demo data saved: ${await count("transactions")} transactions, ${await count("budgets")} budgets.`);
} catch (error) {
  console.error("Failed:", error.message);
  process.exitCode = 1;
} finally {
  await client.close();
}
