import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { initTRPC } from "@trpc/server";
import superjson from "superjson";

const t = initTRPC.create({ transformer: superjson });

function parseIcalDate(raw: string): string {
  const trimmed = raw.trim();
  return `${trimmed.slice(0, 4)}-${trimmed.slice(4, 6)}-${trimmed.slice(6, 8)}`;
}

const appRouter = t.router({
  calendar: t.router({
    getAvailability: t.procedure.query(async () => {
      try {
        const icalUrl =
          "http://www.fewo-direkt.de/icalendar/b25e2d04980d446881e830ab6701a9cc.ics";

        const response = await fetch(icalUrl);
        if (!response.ok) {
          throw new Error(`Failed to fetch calendar: ${response.statusText}`);
        }

        const icalText = await response.text();
        const bookedDates: string[] = [];
        const lines = icalText.split("\n");
        let currentEvent: { dtstart?: string; dtend?: string } = {};

        for (const line of lines) {
          const trimmedLine = line.trim();
          if (line.startsWith("DTSTART")) {
            const dateStr = line.split(":")[1];
            if (dateStr) currentEvent.dtstart = parseIcalDate(dateStr);
          } else if (line.startsWith("DTEND")) {
            const dateStr = line.split(":")[1];
            if (dateStr) currentEvent.dtend = parseIcalDate(dateStr);
          } else if (trimmedLine === "END:VEVENT") {
            if (currentEvent.dtstart && currentEvent.dtend) {
              const start = new Date(currentEvent.dtstart);
              const end = new Date(currentEvent.dtend);
              for (
                let d = new Date(start);
                d < end;
                d.setDate(d.getDate() + 1)
              ) {
                const dateStr = d.toISOString().split("T")[0];
                if (!bookedDates.includes(dateStr)) bookedDates.push(dateStr);
              }
            }
            currentEvent = {};
          }
        }

        return {
          success: true,
          bookedDates: bookedDates.sort(),
          lastUpdated: new Date().toISOString(),
        };
      } catch (error) {
        return {
          success: false,
          bookedDates: [],
          lastUpdated: new Date().toISOString(),
          error: error instanceof Error ? error.message : "Unknown error",
        };
      }
    }),
  }),

  system: t.router({
    health: t.procedure.query(() => ({ ok: true })),
  }),

  auth: t.router({
    me: t.procedure.query(() => null),
    logout: t.procedure.mutation(() => ({ success: true })),
  }),
});

export default async (req: Request) => {
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req,
    router: appRouter,
    createContext: () => ({}),
  });
};

export const config = {
  path: "/api/trpc/*",
};
