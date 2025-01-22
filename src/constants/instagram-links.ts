import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";

interface Instagram {
  id: number;
  src: StaticImageData;
  alt: string;
  href: string;
}

export const InstagramLinks: Instagram[] = [
  { id: 1, src: ImageRegistry.Instagram1, alt: "image", href: "#" },
  { id: 2, src: ImageRegistry.Instagram2, alt: "image", href: "#" },
  { id: 3, src: ImageRegistry.Instagram3, alt: "image", href: "#" },
  { id: 4, src: ImageRegistry.Instagram4, alt: "image", href: "#" },
];
