export interface Address {
  id: number;
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  country: string;
}

export const addressData: Address[] = [
  {
    id: 1,
    name: "Dainne Russell",
    street: "4140 Parker Rd",
    city: "Allentown",
    state: "New Mexico",
    zip: "31134",
    phone: "+1 (555) 123-4567",
    country:"us"
  },
  {
    id: 2,
    name: "John Smith",
    street: "1234 Maple Street",
    city: "Springfield",
    state: "IL",
    zip: "62704",
    phone: "+1 (555) 123-4567",
     country:"UAE"
  },
];
