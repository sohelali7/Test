import { StaticImageData } from "next/image";


/**
 * Sample format to be passed to the login form
 */
export interface ILoginPayload {
  email: string;
  password: string;
}

export type TCategory = {
  id: number;
  name: string;
  image:string[]
  href: string;
};

/**
 * This API response of all the category on the platform
 */
export interface ICategoryResponse {
  status: boolean;
  message: string;
  success: true;
  data: TCategory[];
}
 
export type TSubCategory = {
  id: number;
  name: string;
  image:string[]
  href: string;
  slug: string;
};

/**
 * This API response of all the category on the platform
 */
export interface ISubCategoryResponse {
  status: boolean;
  message: string;
  success: true;
  data: TSubCategory[];
}

export interface ICreateProductPayload {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  width: number;
  height: number;
  material: string;
  color: string;
  fabric: string;
  weight: number;
  shape: string;
  quantity: number;
  category: string;
  gallery: string[];
  isApproved: boolean;
  vendorId: string;
  subCategory: string;
}

export type TNewArrival = {
  id: number;
  name: string;
  price: number;
  category: string;
  brand: string;
  color: string;
  quantity: number;
  sizes: string[];
  material: string;
  image: string;
  slug: string;
};

export interface INewArrivalResponse {
  status: boolean;
  message: string;
  success: true;
  data: TNewArrival[];

 
}

 export interface IElectronicRangeResponse {
  status: boolean;
  message: string;
  success: true;
  data: TNewArrival[];
 }

  export interface IUltimateFashionResponse {
    status: boolean;
    message: string;
    success: true;
    data: TNewArrival[];
  }

   export interface ILimitedEditionResponse {
     status: boolean;
     message: string;
     success: true;
     data: TNewArrival[];
   }

   export interface ISupportDeskResponse {
     status: boolean;
     message: string;
     success: true;
     data: TNewArrival[];
   }

   export interface IQuickLinkResponse {
     status: boolean;
     message: string;
     success: true;
     data: TNewArrival[];
   }

    export interface IInfoHomeResponse {
      status: boolean;
      message: string;
      success: true;
      data: TNewArrival[];
    }

     export interface IOrderHistoryResponse {
       status: boolean;
       message: string;
       success: true;
       data: TNewArrival[];
     }

      export interface IWishListResponse {
        status: boolean;
        message: string;
        success: true;
        data: TNewArrival[];
      }
      export type TServices= {
        price: number;
        rating: number;
        description: string;
        title: string;
         id: string;
          name: string;
          image: StaticImageData;
          href: string;
      };
      
      /**
       * This API response of all the category on the platform
       */
      export interface IServicesResponse {
        status: boolean;
        message: string;
        success: true;
        data: TServices[];
      }
      export interface ISubServicesResponse {
        status: boolean;
        message: string;
        success: true;
        data: TServices[];
      }

      export interface IPackagesResponse {
        status: boolean;
        message: string;
        success: true;
        data: TServices[];
      }