import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";
import { client } from "@/lib/db";

const handler = toNextJsHandler(auth);

export async function GET(request) {
  await client.connect(); // recovers if an earlier connection failed (see db.js)
  return handler.GET(request);
}

export async function POST(request) {
  await client.connect();
  return handler.POST(request);
}
