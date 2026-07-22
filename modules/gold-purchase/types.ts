export interface PurchasePayload {
  nominalRupiah: number;
}

export interface PurchaseResult {
  transactionId: string;
  gram: number;
  amountRupiah: number;
}
