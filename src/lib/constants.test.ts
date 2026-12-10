import { describe, expect, it } from "vitest";
import { BUSINESS_HOURS } from "./constants";

describe("weekly business schedule", () => {
  it("is closed on Mondays", () => {
    expect(BUSINESS_HOURS.closedDay).toBe(1);
    expect(BUSINESS_HOURS.openDays).not.toContain(1);
  });

  it("is open on Tuesdays instead of closing", () => {
    expect(BUSINESS_HOURS.openDays).toContain(2);
    expect(BUSINESS_HOURS.closedDay).not.toBe(2);
  });
});