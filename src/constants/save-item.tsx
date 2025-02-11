// Define the interface for address data
export interface CardList {
  id: number;
  bankName: string;
  accountNumber: string;
}

// Predefined address list data
export const cardListData: CardList[] = [
  {
    id: 1,
    bankName: "SoudiUnion Bank",
    accountNumber: "1234567890123456",
  },
  {
    id: 2,
    bankName: "SoudiCapital Trust",
    accountNumber: "9874563210123420",
  },
  {
    id: 3,
    bankName: "SoudiCentral Trust",
    accountNumber: "9874563210122025",
  },
];
