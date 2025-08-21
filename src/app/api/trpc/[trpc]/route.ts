import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { type NextRequest } from "next/server";
import { getServerSession } from "next-auth";

import { appRouter } from "@/server/api/root";
import { authOptions } from "@/server/auth";
import { db } from "@/lib/db";

const handler = (req: NextRequest) =>
  fetchRequestHandler({
    endpoint: "/api/trpc",
    req,
    router: appRouter,
    createContext: async () => {
      // For the fetch adapter, we need to get the session differently
      const session = await getServerSession(authOptions);
      
      return {
        session,
        db,
      };
    },
    onError:
      process.env.NODE_ENV === "development"
        ? ({ path, error }) => {
            console.error(
              `❌ tRPC failed on ${path ?? "<no-path>"}: ${error.message}`
            );
          }
        : undefined,
  });

export { handler as GET, handler as POST };