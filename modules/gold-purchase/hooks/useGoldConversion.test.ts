import { calculateGram } from "./useGoldConversion";

describe("calculateGram", () => {
  it("calculates gram correctly for a standard purchase", () => {
    // 1,250,000 Rupiah at 1,250,000/gram = 1.0 gram
    expect(calculateGram(1250000, 1250000)).toBe(1);
  });

  it("calculates fractional grams", () => {
    // 500,000 Rupiah at 1,250,000/gram = 0.4 gram
    expect(calculateGram(500000, 1250000)).toBeCloseTo(0.4, 4);
  });

  it("returns 0 when nominalRupiah is 0", () => {
    expect(calculateGram(0, 1250000)).toBe(0);
  });

  it("returns 0 when pricePerGram is 0", () => {
    expect(calculateGram(1250000, 0)).toBe(0);
  });

  it("returns 0 when nominalRupiah is negative", () => {
    expect(calculateGram(-100000, 1250000)).toBe(0);
  });

  it("returns 0 when pricePerGram is negative", () => {
    expect(calculateGram(100000, -1250000)).toBe(0);
  });

  it("handles very small purchases", () => {
    // 10,000 Rupiah at 1,250,000/gram = 0.008 gram
    expect(calculateGram(10000, 1250000)).toBeCloseTo(0.008, 4);
  });

  it("handles very large purchases", () => {
    // 100,000,000 Rupiah at 1,250,000/gram = 80 gram
    expect(calculateGram(100000000, 1250000)).toBeCloseTo(80, 4);
  });
});
