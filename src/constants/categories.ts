interface Product {
  id: number;
  name: string;
  href: string;
  subcategories?: { id: number; name: string }[]; // Optional subcategories
}

export const categories: Product[] = [
  {
    id: 1,
    name: "Electronics",
    href: "#",
    subcategories: [
      { id: 101, name: "Mobile Phones" },
      { id: 102, name: "Laptops" },
      { id: 103, name: "Cameras" },
    ],
  },
  {
    id: 2,
    name: "Fashion",
    href: "#",
    subcategories: [
      { id: 201, name: "Men's Clothing" },
      { id: 202, name: "Women's Clothing" },
      { id: 203, name: "Accessories" },
    ],
  },
  {
    id: 3,
    name: "Home & Kitchen",
    href: "#",
    subcategories: [
      { id: 301, name: "Furniture" },
      { id: 302, name: "Appliances" },
      { id: 303, name: "Cookware" },
    ],
  },
  {
    id: 4,
    name: "Beauty & Personal Care",
    href: "#",
    subcategories: [
      { id: 401, name: "Makeup" },
      { id: 402, name: "Skincare" },
      { id: 403, name: "Hair Care" },
    ],
  },
  {
    id: 5,
    name: "Groceries",
    href: "#",
    subcategories: [
      { id: 501, name: "Fruits & Vegetables" },
      { id: 502, name: "Beverages" },
      { id: 503, name: "Snacks" },
    ],
  },
  {
    id: 6,
    name: "Sports & Outdoors",
    href: "#",
    subcategories: [
      { id: 601, name: "Exercise Equipment" },
      { id: 602, name: "Outdoor Gear" },
      { id: 603, name: "Sportswear" },
    ],
  },
  {
    id: 7,
    name: "Toys & Games",
    href: "#",
    subcategories: [
      { id: 701, name: "Action Figures" },
      { id: 702, name: "Board Games" },
      { id: 703, name: "Dolls" },
    ],
  },
  {
    id: 8,
    name: "Automotive",
    href: "#",
    subcategories: [
      { id: 801, name: "Car Accessories" },
      { id: 802, name: "Motorbike Gear" },
      { id: 803, name: "Tools & Equipment" },
    ],
  },
];
