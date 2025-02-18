import { ImageRegistry } from "./images-registry";

export interface FilterOption {
    id: string;
    label: string;
    count?: number;
    rating?: number;
  }
  
  export const ProductCategories: FilterOption[] = [
    { id: "1", label: "Fresh Fruit", count: 25 },
    { id: "2", label: "Vegetables", count: 150 },
    { id: "3", label: "Cooking", count: 54 },
    { id: "4", label: "Snacks", count: 27 },
    { id: "4", label: "Beverages", count: 43 },
    { id: "4", label: "Beauty & Health", count: 38 },
    { id: "4", label: "Bread & Bakery", count: 15 },
  ];
  
  export const ProductRatings: FilterOption[] = [
    { id: "5", label: "5.0 & up", rating: 5.1},
    { id: "4", label: "4.0 & up" , rating: 4.1},
    { id: "3", label: "3.0 & up" , rating: 3.1},
    { id: "2", label: "2.0 & up" , rating: 2.1},
  ];
  
  export const ProductTags: FilterOption[] = [
    { id: "1", label: "Healthy" },
    { id: "2", label: "Low Fat" },
    { id: "3", label: "Vegetarian" },
    { id: "4", label: "kid foods" },
    { id: "5", label: "Vitamins" },
    { id: "6", label: "Bread" },
    { id: "7", label: "Meat" },
    { id: "8", label: "Snacks" },
    { id: "9", label: "Tiffin" },
    { id: "10", label: "Launch" },
    { id: "11", label: "Dinner" },
    { id: "12", label: "Breakfast" },
    { id: "13", label: "Fruit" },
  ];


  export const discountData = [
    {
      // discount: "79% Discount",
      // description: "on your first order",
      // linkText: "Shop Now",
      imageSrc: ImageRegistry.banner,
    },
  ];