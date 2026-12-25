import { z } from "zod";

// A MongoDB id sent by the browser
export const idSchema = (message) => z.string(message).regex(/^[a-f\d]{24}$/i, message);
