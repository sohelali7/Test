import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";

type Review = {
  name: string;
  date: string;
  rating: number;
  text: string;
  image?: StaticImageData;
};

export const reviews: Review[] = [
  {
    name: "Kristin Watson",
    date: "20 Oct, 2025",
    rating: 5,
    text: "Duis at ullamcorper nulla, eu dictum eros.",
    image: ImageRegistry.profile1,
  },
  {
    name: "Jane Cooper",
    date: "30 Apr, 2021",
    rating: 4,
    text: 'Keep the soil evenly moist for the healthiest growth. If the sun gets too hot, Chinese cabbage tends to "bolt" or go to seed; in long periods of heat, some kind of shade may be helpful. Watch out for snails, as they will harm the plants.',
    image: ImageRegistry.profile2,
  },
  {
    name: "Jacob Jones",
    date: "20 Oct, 2024",
    rating: 3,
    text: "Vivamus eget euismod magna. Nam sed lacinia nibh, et lacinia lacus.",
    image: ImageRegistry.profile3,
  },
  {
    name: "Ralph Edwards",
    date: "20 Oct, 2020",
    rating: 5,
    text: "200+ Canton Pak Choi Bok Choy Chinese Cabbage Seeds Heirloom Non-GMO Productive Brassica rapa VAR. chinensis.",
    image: ImageRegistry.profile4,
  },
];