import "server-only";
import { refresh, revalidatePath } from "next/cache";

// Call this at the end of an action that changed something. It updates the page
// the user is on, and drops any copy of the other dashboard pages the browser
// has kept: one change can affect the overview, budgets and transactions.
export function refreshPages() {
  revalidatePath("/dashboard", "layout");
  refresh();
}
