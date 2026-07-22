import { formatDate } from "./formatDate";

describe("formatDate", () => {
  it("formats an ISO date string to Indonesian format", () => {
    const result = formatDate("2026-07-22T14:30:00.000Z");
    // Should contain day, month abbreviation, year, and time
    expect(result).toMatch(/22/);
    expect(result).toMatch(/Jul/);
    expect(result).toMatch(/2026/);
  });

  it("formats another date correctly", () => {
    const result = formatDate("2026-01-15T09:05:00.000Z");
    expect(result).toMatch(/15/);
    expect(result).toMatch(/Jan/);
    expect(result).toMatch(/2026/);
  });
});
