import { type FetchCreateContextFnOptions } from "@trpc/server/adapters/fetch";
import { db } from "@/lib/db";

export async function createContext(opts?: FetchCreateContextFnOptions) {
  // In a real app, get user from session/token
  const user = null; // Placeholder - will be replaced with actual auth

  return {
    db,
    user,
    req: opts?.req,
    resHeaders: opts?.resHeaders,
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;