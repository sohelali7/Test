import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";

interface LimitedEdition {
  image: StaticImageData;
  title: string;
  subtitle: string;
  discount: string;
  description: string;
  text: string;
}

export const LimitedEditionData: LimitedEdition = {
  image: ImageRegistry.DealImage,
  title: "Hurry up! 30% OFF",
  subtitle: "LIMITED EDITION",
  discount: "30% OFF",
  description: "Find clubs that are right for your game",
  text: "Offer expires in:",
};
