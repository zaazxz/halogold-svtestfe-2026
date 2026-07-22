import { useMemo } from "react";

/**
 * Calculate the gram equivalent of a given Rupiah amount at the current gold price.
 * Returns 0 when inputs are invalid.
 */
export function useGoldConversion(
  nominalRupiah: number,
  pricePerGram: number
): number {
  return useMemo(() => {
    if (!pricePerGram || pricePerGram <= 0 || !nominalRupiah || nominalRupiah <= 0) {
      return 0;
    }
    return nominalRupiah / pricePerGram;
  }, [nominalRupiah, pricePerGram]);
}

/**
 * Pure function version for testing (no React dependency).
 */
export function calculateGram(
  nominalRupiah: number,
  pricePerGram: number
): number {
  if (!pricePerGram || pricePerGram <= 0 || !nominalRupiah || nominalRupiah <= 0) {
    return 0;
  }
  return nominalRupiah / pricePerGram;
}
