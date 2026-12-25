// The demo account's sample data. Used by the app and by scripts/seed-demo.mjs,
// which runs with plain Node, so the imports are relative with .js.
import { createHash } from "node:crypto";
import { ObjectId } from "mongodb";
import { getBudgetsCollection } from "./budgets-db.js";
import { addDefaultCategories, getCategoriesCollection } from "./categories-db.js";
import { client, getDb } from "./db.js";
import { addMonths, getDhakaToday } from "./month.js";
import { getTransactionsCollection } from "./transactions-db.js";

// The demo user's name. Nobody can change it, so it also proves an account is
// the demo: refreshDemoData() deletes data, and must never run on a real one.
export const DEMO_NAME = "Demo User";

const MONTHS = 6;
const LAST_DAY = 28; // the biggest day used below

// Limits in taka. With the amounts below, Transport is always normal, Food in
// warning and Shopping over.
const BUDGETS = { Transport: 5000, Food: 9000, Shopping: 4500 };

// One extra per month, so the months don't all look the same
const EXTRAS = [
  { type: "income", category: "Freelance", amount: 14000, note: "Logo design for a client" },
  { category: "Health", amount: 3500, note: "Doctor visit and medicine" },
  { category: "Entertainment", amount: 1800, note: "Cinema and snacks" },
  { type: "income", category: "Freelance", amount: 9000, note: "Website update" },
  { category: "Education", amount: 6500, note: "Online course" },
  { category: "Entertainment", amount: 7200, note: "Weekend trip to Sylhet" },
];
const SHOPPING = [
  [4800, "New shoes"],
  [6900, "Winter clothes"],
  [5300, "Kitchen things"],
  [7600, "Headphones"],
  [4900, "Gift for a friend"],
  [5900, "Desk and lamp"],
];

// Ten transactions for one month, with amounts in taka. The same month always
// gives the same ones.
function getMonthPlan(month) {
  const [year, number] = month.split("-").map(Number);
  const n = year * 12 + number;
  // Up to 5% more or less, in whole 10 taka
  const vary = (taka, seed) => Math.round((taka * (100 + (((n * 7 + seed * 3) % 11) - 5))) / 1000) * 10;
  const [shoppingAmount, shoppingNote] = SHOPPING[n % SHOPPING.length];

  return [
    { day: 1, type: "income", category: "Salary", amount: 65000, note: "Monthly salary" },
    { day: 2, category: "Rent", amount: 18000, note: "House rent" },
    { day: 3, category: "Food", amount: vary(3400, 1), note: "Groceries for the week" },
    { day: 5, category: "Bills", amount: vary(3200, 2), note: "Electricity and internet" },
    { day: 8, category: "Transport", amount: vary(1700, 3), note: "Rides to work" },
    { day: 11, category: "Food", amount: vary(2900, 4), note: "Rice, fish and vegetables" },
    { day: 15, category: "Shopping", amount: shoppingAmount, note: shoppingNote },
    { day: 19, category: "Food", amount: vary(1800, 5), note: "Dinner with friends" },
    { day: 22, category: "Transport", amount: vary(1500, 6), note: "Metro card and bus" },
    { day: LAST_DAY, ...EXTRAS[n % EXTRAS.length] },
  ];
}

// The same transaction always gets the same id, so it can't be saved twice
function getId(...parts) {
  return new ObjectId(createHash("sha256").update(parts.join(":")).digest("hex").slice(0, 24));
}

function buildData(userId, categories, today) {
  const currentMonth = today.slice(0, 7);
  const todayNumber = Number(today.slice(8));
  const createdAt = new Date();
  const findId = (name, type) =>
    categories.find((category) => category.name === name && category.type === type)._id;

  const months = Array.from({ length: MONTHS }, (_, index) => addMonths(currentMonth, -index));
  const transactions = months.flatMap((month) =>
    getMonthPlan(month).map(({ day, type = "expense", category, amount, note }, index) => {
      // This month's fit between the 1st and today, so none is in the future
      const realDay = month === currentMonth ? Math.ceil((day * todayNumber) / LAST_DAY) : day;
      return {
        _id: getId("demo transaction", userId, month, index),
        userId,
        type,
        amount: amount * 100, // poisha
        categoryId: findId(category, type),
        note,
        date: `${month}-${String(realDay).padStart(2, "0")}`,
        createdAt,
      };
    }),
  );
  const budgets = months.flatMap((month) =>
    Object.entries(BUDGETS).map(([category, limit]) => ({
      userId,
      categoryId: findId(category, "expense"),
      month,
      limit: limit * 100,
      createdAt,
    })),
  );
  return { transactions, budgets };
}

// Replaces the demo user's transactions and budgets with ones for the last 6
// months. Does nothing when this month (in Asia/Dhaka) already has some, unless
// force is true. Returns true when it saved new data. now is only for testing.
export async function refreshDemoData(user, { force = false, now = new Date() } = {}) {
  if (user.name !== DEMO_NAME) throw new Error("This account is not the demo account.");
  const userId = user.id;
  const today = getDhakaToday(now);
  const month = today.slice(0, 7);

  const [transactions, budgets, categories, db] = await Promise.all([
    getTransactionsCollection(),
    getBudgetsCollection(),
    getCategoriesCollection(),
    getDb(),
  ]);
  const thisMonth = { userId, date: { $gte: `${month}-01`, $lte: `${month}-31` } };
  if (!force && (await transactions.findOne(thisMonth))) return false;

  await addDefaultCategories(userId);
  const data = buildData(userId, await categories.find({ userId }).toArray(), today);

  // One transaction, so nobody sees half of it. When two visitors get here at
  // once, MongoDB makes the second one start again, and then it finds the data.
  return client.withSession((session) =>
    session.withTransaction(async () => {
      if (!force && (await transactions.findOne(thisMonth, { session }))) return false;
      await transactions.deleteMany({ userId }, { session });
      await budgets.deleteMany({ userId }, { session });
      await transactions.insertMany(data.transactions, { session });
      await budgets.insertMany(data.budgets, { session });
      // Every visitor adds a login record. Remove the ones that have ended.
      await db
        .collection("session")
        .deleteMany({ userId: new ObjectId(userId), expiresAt: { $lt: new Date() } }, { session });
      return true;
    }),
  );
}
