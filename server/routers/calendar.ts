import { publicProcedure, router } from "../_core/trpc";

export const calendarRouter = router({
  getAvailability: publicProcedure.query(async () => {
    try {
      const icalUrl = "http://www.fewo-direkt.de/icalendar/b25e2d04980d446881e830ab6701a9cc.ics";
      
      const response = await fetch(icalUrl);
      if (!response.ok) {
        throw new Error(`Failed to fetch calendar: ${response.statusText}`);
      }

      const icalText = await response.text();
      
      // Parse iCal data to extract booked dates
      const bookedDates: string[] = [];
      const lines = icalText.split("\n");
      
      let currentEvent: { dtstart?: string; dtend?: string } = {};
      
      for (const line of lines) {
        if (line.startsWith("DTSTART")) {
          const dateStr = line.split(":")[1];
          if (dateStr) {
            // Convert YYYYMMDD format to YYYY-MM-DD
            const formatted = dateStr.slice(0, 4) + "-" + dateStr.slice(4, 6) + "-" + dateStr.slice(6, 8);
            currentEvent.dtstart = formatted;
          }
        } else if (line.startsWith("DTEND")) {
          const dateStr = line.split(":")[1];
          if (dateStr) {
            const formatted = dateStr.slice(0, 4) + "-" + dateStr.slice(4, 6) + "-" + dateStr.slice(6, 8);
            currentEvent.dtend = formatted;
          }
        } else if (line === "END:VEVENT") {
          if (currentEvent.dtstart && currentEvent.dtend) {
            // Add all dates in the range as booked
            const start = new Date(currentEvent.dtstart);
            const end = new Date(currentEvent.dtend);
            
            for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
              const dateStr = d.toISOString().split("T")[0];
              if (!bookedDates.includes(dateStr)) {
                bookedDates.push(dateStr);
              }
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
      console.error("[Calendar] Error fetching availability:", error);
      return {
        success: false,
        bookedDates: [],
        lastUpdated: new Date().toISOString(),
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }),
});
