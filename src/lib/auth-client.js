"use client";

import { createAuthClient } from "better-auth/react";

// Better Auth in the browser. With no URL given it talks to
// /api/auth on the site that is open, so it works on any domain.
export const authClient = createAuthClient();
