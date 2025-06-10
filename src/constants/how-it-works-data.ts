import { StaticImageData } from "next/image";
import { ImageRegistry } from "./images-registry";

interface IHowItWorks {
    id: string;
    title: string;
    description: string;
    buttonText: string;
    image: StaticImageData;
 
  }

export const HowItWorksData:IHowItWorks[] = [
    {
      id: "01",
      title: "Sign Up",
      description: "Create your seller account with basic details.",
      buttonText: "Register Now",
      image: ImageRegistry.SignUp,
    },
    {
      id: "02",
      title: "List Your Products",
      description: "Upload product details, images, and set prices.",
      buttonText: "View Listing Tips",
      image: ImageRegistry.ProductList,
    },
    {
      id: "03",
      title: "Start Selling",
      description: "Receive orders, ship products, and get paid securely.",
      buttonText: "Start Now",
      image:ImageRegistry.StartSelling,
    },
  ];