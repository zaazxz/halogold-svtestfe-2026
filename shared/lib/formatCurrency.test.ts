import { formatRupiah } from "./formatCurrency";

describe("formatRupiah", () => {
  it("formats 1250000 as Indonesian Rupiah", () => {
    const result = formatRupiah(1250000);
    // Intl.NumberFormat may use different space characters depending on the environment
    expect(result).toMatch(/Rp\s*1[.,]250[.,]000/);
  });

  it("formats 0 correctly", () => {
    const result = formatRupiah(0);
    expect(result).toMatch(/Rp\s*0/);
  });

  it("formats small amounts", () => {
    const result = formatRupiah(500);
    expect(result).toMatch(/Rp\s*500/);
  });

  it("formats large amounts", () => {
    const result = formatRupiah(10000000);
    expect(result).toMatch(/Rp\s*10[.,]000[.,]000/);
  });
});
