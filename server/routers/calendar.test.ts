import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { appRouter } from "../routers";
import type { TrpcContext } from "../_core/context";

// Mock context
function createMockContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("calendar.getAvailability", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should return empty booked dates on fetch error", async () => {
    // Mock fetch to fail
    global.fetch = vi.fn().mockRejectedValueOnce(new Error("Network error"));

    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.calendar.getAvailability();

    expect(result.success).toBe(false);
    expect(result.bookedDates).toEqual([]);
    expect(result.error).toBeDefined();
  });

  it("should parse iCal data and extract booked dates", async () => {
    // Mock iCal data
    const mockICalData = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Test//Test//EN
BEGIN:VEVENT
DTSTART:20260610
DTEND:20260615
SUMMARY:Booking
END:VEVENT
BEGIN:VEVENT
DTSTART:20260620
DTEND:20260625
SUMMARY:Another Booking
END:VEVENT
END:VCALENDAR`;

    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      text: async () => mockICalData,
    });

    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.calendar.getAvailability();

    expect(result.success).toBe(true);
    expect(result.bookedDates).toContain("2026-06-10");
    expect(result.bookedDates).toContain("2026-06-14");
    expect(result.bookedDates).toContain("2026-06-20");
    expect(result.bookedDates).toContain("2026-06-24");
    expect(result.bookedDates.length).toBeGreaterThan(0);
  });

  it("should handle HTTP errors gracefully", async () => {
    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: false,
      statusText: "Not Found",
    });

    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.calendar.getAvailability();

    expect(result.success).toBe(false);
    expect(result.bookedDates).toEqual([]);
    expect(result.error).toBeDefined();
  });

  it("should return lastUpdated timestamp", async () => {
    const mockICalData = `BEGIN:VCALENDAR
VERSION:2.0
END:VCALENDAR`;

    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      text: async () => mockICalData,
    });

    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.calendar.getAvailability();

    expect(result.lastUpdated).toBeDefined();
    expect(new Date(result.lastUpdated).getTime()).toBeLessThanOrEqual(Date.now());
  });

  it("should sort booked dates in ascending order", async () => {
    const mockICalData = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:20260625
DTEND:20260630
END:VEVENT
BEGIN:VEVENT
DTSTART:20260610
DTEND:20260615
END:VEVENT
END:VCALENDAR`;

    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      text: async () => mockICalData,
    });

    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.calendar.getAvailability();

    expect(result.success).toBe(true);
    // Check that dates are sorted (lexicographic comparison works for YYYY-MM-DD format)
    for (let i = 1; i < result.bookedDates.length; i++) {
      expect(result.bookedDates[i] >= result.bookedDates[i - 1]).toBe(true);
    }
  });

  it("should not include duplicate dates", async () => {
    const mockICalData = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
DTSTART:20260610
DTEND:20260612
END:VEVENT
BEGIN:VEVENT
DTSTART:20260611
DTEND:20260613
END:VEVENT
END:VCALENDAR`;

    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      text: async () => mockICalData,
    });

    const ctx = createMockContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.calendar.getAvailability();

    expect(result.success).toBe(true);
    // Check that 2026-06-11 appears only once
    const count = result.bookedDates.filter((d) => d === "2026-06-11").length;
    expect(count).toBe(1);
  });
});
