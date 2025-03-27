// import { useAuthStore } from "@/services/stores";
import { ApiClient } from "../../api-client";

import {
  IElectronicRangeResponse,
  IInfoHomeResponse,
  ILimitedEditionResponse,
  INewArrivalResponse,
  IOrderHistoryResponse,
  IQuickLinkResponse,
  ISupportDeskResponse,
  IUltimateFashionResponse,
  IWishListResponse,
  ILoginPayload,
  ICategoryResponse,
  ISubCategoryResponse,
  IServicesResponse,
  ISingleSubCategoryResponse,
  ISubServicesResponse,
  IPackagesResponse,
  IFreshPicksResponse,
  IProductListingResponse,
  IProductDetailsResponse,
  IProductFilterResponse,
  IOfferResponse,
  IClothingResponse,
  IProductManagementListResponse,
  IVendorServiceListResponse,
  ICreateServicesPayload,
  ICreateVendorServicesResponse,
  ICreateVendorProductPayload,
  ICreateVendorProductResponse,
  ICreateWishListResponse,
  ICreateWishListPayload,
  IVendorInventoryResponse,
  IVendorInventoryResponsePayload,
  IAddVendorInventoryResponse,
  IDeleteProductResponse,
  IUpdateInventoryResponsePayload,
  ICreateProductCategoryPayload,
  ICreateProductCategoryResponse,
  ILoginUserResponse,
  ICreateSupportPayload,
  IVendorSupportListResponse,
  IVendorBrandListResponse,
  ICreateSupportResponseData,
  IVendorGetOrderListResponse,
  IMyBookingListResponse,
  ICreateAccountPayload,
  TCreateAccountResponseData,
  ICreateServicePayload,
  TCreateServiceResponseData,
  ICreateProductPayload,
  TCreateProductResponseData,
  IGetBookingDetailsResponse,
  IUpdateServicePayload,
  IUpdateServiceResponseData,
  IVendorRecentOrderListResponse,
  IgetOrderDetailResponse,
  ICustomerAddressResponse,
  IDeleteAddressResponse,
  ICreateAddressPayload,
  ICreateAddressResponseData,
  IUpdateAddressResponseData,
  IUpdateAddressPayload,
  IDashboardCountResponse,
} from "./types";

import {
  fetchAllCategoryUrl,
  fetchAllSubCategoryUrl,
  fetchAllFeatureProductsUrl,
  // fetchAllOfferUrl,
  fetchAllNewArrivalsProductsUrl,
  fetchAllTrendingProductsUrl,
  fetchElectronicRangeListUrl,
  fetchInfoHomeListUrl,
  fetchLimitedEditionListUrl,
  fetchNewArrivalListUrl,
  fetchOrderHistoryListUrl,
  fetchQuickLinkListUrl,
  fetchSupportDeskListUrl,
  fetchUltimateFashionListUrl,
  fetchWishListUrl,
  fetchAllServicesUrl,
  fetchSingleSubCategoryUrl,
  fetchSubServicesUrl,
  fetchPackagesUrl,
  fetchFreshPicksListUrl,
  fetchProductListingUrl,
  fetchProductDetailsUrl,
  fetchProductFilterUrl,
  fetchAllOfferUrl,
  fetchClothingListUrl,
  fetchProductManagementListUrl,
  fetchVendorServiceListUrl,
  postCreateServicesUrl,
  postCreateVendorProductUrl,
  postAddRemoveWishListUrl,
  fetchVendorInventoryUrl,
  postVendorInventoryUrl,
  deleteVendorInventoryUrl,
  putVendorInventoryUrl,
  fetchVendorInventoryDetailsbyIdUrl,
  postAdminProductCategoryUrl,
  loginUrl,
  postCreateSupportUrl,
  fetchVendorSupportListUrl,
  fetchVendorBrandListUrl,
  fetchVendorGetOrderListUrl,
  fetchMyBookingListUrl,
  postCreateServiceUrl,
  postCreateProductUrl,
  fetchBookingDetailsUrl,
  updateBookingDetailsUrl,
  postCreateAccountsUrl,
  fetchVendorRecentOrderListUrl,
  fetchVendorOrderDetailsbyIdUrl,
  fetchAddressListUrl,
  deleteAddressUrl,
  postCreateAddressUrl,
  updateAddressUrl,
  fetchDashboardCountUrl,
} from "./urls";
import { IApiError } from "@/utils";

/**
 * This is provides the API client methods for the application and routes.
 */
export class CommunityClient extends ApiClient {
  private static classInstance?: CommunityClient;

  private constructor() {
    super({
      baseURL: process.env.NEXT_PUBLIC_ASRAE_API_BASE_URL,
    });
  }

  /**
   * Applying the dreaded singleton pattern here to reuse the axios instance.
   */
  public static readonly getClientInstance = () => {
    if (!this.classInstance) {
      this.classInstance = new CommunityClient();
    }

    return this.classInstance;
  };

  /**
   * This authenticates the user with the email and password provided
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public userLogin = async (payload: ILoginPayload) => {
    /**
     * TODO: Check this API call example to call other API's
     */
    const response = await this.post<
      ILoginUserResponse,
      ILoginPayload,
      IApiError
    >(loginUrl(), payload, {
      requiresAuth: false,
    });
    if (!response?.success) {
      throw response?.error;
    }

    return response?.data;
  };

  /**
   * This fetches the list of category on the Asrae Marketplace.
   */
  public fetchAllCategory = async () => {
    const response = await this.get<ICategoryResponse>(fetchAllCategoryUrl(), {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  /**
   * This fetches the list of Sub-category on the Asrae Marketplace.
   */

  public fetchAllSubCategory = async () => {
    const response = await this.get<ISubCategoryResponse>(
      fetchAllSubCategoryUrl(),
      {
        requiresAuth: true,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  // /**
  //  * This fetches the list of Sub-category on the Asrae Marketplace.
  //  */
  public fetchSingleSubCategory = async (id: string) => {
    const response = await this.get<ISingleSubCategoryResponse>(
      fetchSingleSubCategoryUrl(id),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data.data;
  };

  /**
   * This fetches the list of products on the Asrae Marketplace.
   */
  public fetchAllFeatureProducts = async () => {
    const response = await this.get<ICategoryResponse>(
      fetchAllFeatureProductsUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  /**
   * This fetches the list of handmade carpet products on the Asrae Marketplace.
   */
  public fetchAllOffer = async () => {
    const response = await this.get<IOfferResponse>(fetchAllOfferUrl(), {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  /**
   * This fetches the list of new arrivals products on the Asrae Marketplace.
   */
  public fetchAllNewArrivalsProducts = async () => {
    const response = await this.get<ICategoryResponse>(
      fetchAllNewArrivalsProductsUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  /**
   * This fetches the list of trending products on the Asrae Marketplace.
   */
  public fetchAllTrendingProducts = async () => {
    const response = await this.get<ICategoryResponse>(
      fetchAllTrendingProductsUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  public fetchNewArrivalList = async () => {
    const response = await this.get<INewArrivalResponse>(
      fetchNewArrivalListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  /**
   * Fetches the list of fresh picks.
   *
   * @returns {Promise<IFreshPicksResponse['data']['data']>} A promise that resolves to the list of fresh picks.
   * @throws Will throw an error if the response is unsuccessful.
   */
  public fetchFreshPicksList = async () => {
    const response = await this.get<IFreshPicksResponse>(
      fetchFreshPicksListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  public fetchElectronicRangeList = async () => {
    const response = await this.get<IElectronicRangeResponse>(
      fetchElectronicRangeListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  /**
   * This fetches the list of Ultimate Fashion on the Asrae Marketplace.
   */
  public fetchUltimateFashionList = async () => {
    const response = await this.get<IUltimateFashionResponse>(
      fetchUltimateFashionListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };
  /**
   * This fetches the list of Limited Edition on the Asrae Marketplace.
   */
  public fetchLimitedEditionList = async () => {
    const response = await this.get<ILimitedEditionResponse>(
      fetchLimitedEditionListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };
  /**
   * This fetches the list of Support Desk on the Asrae Marketplace.
   */
  public fetchSupportDeskList = async () => {
    const response = await this.get<ISupportDeskResponse>(
      fetchSupportDeskListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };
  /**
   * This fetches the list of Quick Link on the Asrae Marketplace.
   */
  public fetchQuickLinkList = async () => {
    const response = await this.get<IQuickLinkResponse>(
      fetchQuickLinkListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };
  /**
   * This fetches the list of Info Home on the Asrae Marketplace.
   */
  public fetchInfoHomeList = async () => {
    const response = await this.get<IInfoHomeResponse>(fetchInfoHomeListUrl(), {
      requiresAuth: false,
    });
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  /**
   * This fetches the list of Order History on the Asrae Marketplace.
   */
  public fetchOrderHistoryList = async (id: string) => {
    const response = await this.get<IOrderHistoryResponse>(
      fetchOrderHistoryListUrl(id),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  /**
   * This fetches the list of Wish List on the Asrae Marketplace.
   */
  public fetchWishList = async () => {
    const response = await this.get<IWishListResponse>(fetchWishListUrl(), {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  /**
   * This fetches the list of All Services on the Asrae Marketplace.
   */
  public fetchAllServices = async () => {
    const response = await this.get<IServicesResponse>(fetchAllServicesUrl(), {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  /**
   * This fetches the list of Sub-Services on the Asrae Marketplace.
   */
  public fetchSubServicesList = async (id: string) => {
    const response = await this.get<ISubServicesResponse>(
      fetchSubServicesUrl(id), 
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  /**
   * This fetches the list of Packages List on the Asrae Marketplace.
   */
  public fetchPackagesList = async (id: string) => {
    const response = await this.get<IPackagesResponse>(fetchPackagesUrl(id), {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  public fetchProductListing = async () => {
    const response = await this.get<IProductListingResponse>(
      fetchProductListingUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  /**
   * This fetches the list of Clothing List on the Asrae Marketplace.
   */
  public fetchClothingList = async () => {
    const response = await this.get<IClothingResponse>(fetchClothingListUrl(), {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  public fetchProductDetails = async (id: string) => {
    const response = await this.get<IProductDetailsResponse>(
      fetchProductDetailsUrl(id),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  public fetchProductFilter = async (id: string) => {
    const response = await this.get<IProductFilterResponse>(
      fetchProductFilterUrl(id),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  /**
   * Fetches the list of product management items.
   * @returns {Promise<IProductManagementListResponse>} A promise that resolves to the product management list.
   * @throws Error if the API response is unsuccessful.
   */
  public fetchProductManagementList = async () => {
    const response = await this.get<IProductManagementListResponse>(
      fetchProductManagementListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  /**
   * Fetches the list of vendor services.
   * @returns {Promise<IVendorServiceListResponse>} A promise that resolves to the vendor service list.
   * @throws Error if the API response is unsuccessful.
   */
  public fetchVendorServiceList = async () => {
    const response = await this.get<IVendorServiceListResponse>(
      fetchVendorServiceListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  /**
   * Creates a new vendor service.
   * @param {ICreateServicesPayload} payload - The data for creating a vendor service.
   * @returns {Promise<ICreateVendorServicesResponse>} A promise that resolves to the created vendor service response.
   * @throws Error if the API response is unsuccessful.
   */
  public postCreateVendorServices = async (payload: ICreateServicesPayload) => {
    const response = await this.post<
      ICreateVendorServicesResponse,
      ICreateServicesPayload
    >(postCreateServicesUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  /**
   * Creates a new vendor product.
   * @param {ICreateVendorProductPayload} payload - The data for creating a vendor product.
   * @returns {Promise<ICreateVendorProductResponse>} A promise that resolves to the created vendor product response.
   * @throws Error if the API response is unsuccessful.
   */
  public postCreateVendorProduct = async (
    payload: ICreateVendorProductPayload
  ) => {
    const response = await this.post<
      ICreateVendorProductResponse,
      ICreateVendorProductPayload
    >(postCreateVendorProductUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  //  * This fetches all the previously raised user profile.
  //  */
  public postAdminProductCategory = async (
    payload: ICreateProductCategoryPayload
  ) => {
    const response = await this.post<
      ICreateProductCategoryResponse,
      ICreateProductCategoryPayload
    >(postAdminProductCategoryUrl(), payload, {
      requiresAuth: true,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    // TODO: Remove this comment once the isMock is removed above.
    return response?.data?.data;
  };

  /**
   * This fetches all the previously raised user profile.
   */
  public postAddRemoveWishList = async (payload: ICreateWishListPayload) => {
    const response = await this.post<
      ICreateWishListResponse,
      ICreateWishListPayload
    >(postAddRemoveWishListUrl(), payload, {
      requiresAuth: true,
    });
    if (!response?.success) {
      throw response?.errorData;
    }

    // TODO: Remove this comment once the isMock is removed above.
    return response?.data?.data;
  };

  public fetchVendorInventoryList = async () => {
    const response = await this.get<IVendorInventoryResponse>(
      fetchVendorInventoryUrl(),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  /**
   * This fetches all the previously raised inventory.
   */

  public fetchVendorInventoryDetailsbyIdList = async (id: string) => {
    const response = await this.get<IAddVendorInventoryResponse>(
      fetchVendorInventoryDetailsbyIdUrl(id),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };
  /**
   * This fetches all the previously raised inventory.
   */
  public postVendorInventory = async (
    payload: IVendorInventoryResponsePayload
  ) => {
    const response = await this.post<
      IAddVendorInventoryResponse,
      IVendorInventoryResponsePayload
    >(postVendorInventoryUrl(), payload, {
      requiresAuth: true,
    });
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  public postCreateSupport = async (payload: ICreateSupportPayload) => {
    const response = await this.post<
      ICreateSupportResponseData,
      ICreateSupportPayload
    >(postCreateSupportUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  public putVendorInventorybyId = async ({
    id,
    payload,
  }: IUpdateInventoryResponsePayload) => {
    const response = await this.put<
      IAddVendorInventoryResponse,
      IVendorInventoryResponsePayload
    >(putVendorInventoryUrl(id), payload, {
      requiresAuth: true,
    });

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data.data;
  };

  public deleteInventoryById = async (id: string) => {
    const response = await this.del<IDeleteProductResponse>(
      deleteVendorInventoryUrl(id),
      {
        requiresAuth: true,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  public fetchSupportList = async () => {
    const response = await this.get<IVendorSupportListResponse>(
      fetchVendorSupportListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  public fetchBrandList = async () => {
    const response = await this.get<IVendorBrandListResponse>(
      fetchVendorBrandListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  public fetchGetOrderList = async () => {
    const response = await this.get<IVendorGetOrderListResponse>(
      fetchVendorGetOrderListUrl(),
      {
        requiresAuth: true,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  public fetchMyBookingList = async () => {
    const response = await this.get<IMyBookingListResponse>(
      fetchMyBookingListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  public postCreateService = async (payload: ICreateServicePayload) => {
    const response = await this.post<
      TCreateServiceResponseData,
      ICreateServicePayload
    >(postCreateServiceUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  public postCreateProduct = async (payload: ICreateProductPayload) => {
    const response = await this.post<
      TCreateProductResponseData,
      ICreateProductPayload
    >(postCreateProductUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  public fetctBookingDetails = async () => {
    const response = await this.get<IGetBookingDetailsResponse>(
      fetchBookingDetailsUrl(),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };
  public updateServices = async (payload: IUpdateServicePayload) => {
    const response = await this.post<
      IUpdateServiceResponseData,
      IUpdateServicePayload
    >(updateBookingDetailsUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  public postCreateAccount = async (payload: ICreateAccountPayload) => {
    const response = await this.post<
      TCreateAccountResponseData,
      ICreateAccountPayload
    >(postCreateAccountsUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  public fetchRecentOrderList = async () => {
    
    const response = await this.get<IVendorRecentOrderListResponse>(
      fetchVendorRecentOrderListUrl(),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success)
       {
      
      throw response?.errorData;
    }
  
    return response?.data?.data;
  };
/**
   * This fetches all the previously raised inventory.
   */

public fetchVendorOrderDetailsbyId = async (id: string) => {
  const response = await this.get<IgetOrderDetailResponse>(
    fetchVendorOrderDetailsbyIdUrl(id),
    {
      requiresAuth: false,
    }
  );
  if (!response?.success) {
    throw response?.errorData;
  }
  return response?.data?.data;
};


  /**
   * This fetches the list of Address List on the Asrae Marketplace.
   */
  
  public fetchAddressList = async () => {
    const response = await this.get<ICustomerAddressResponse>(
      fetchAddressListUrl(),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

   /**
   * delete customer address api url
   */
  public deleteCustomerAddressById = async (id: string) => {
    const response = await this.del<IDeleteAddressResponse>(
      deleteAddressUrl(id),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };


     /**
   * add customer address api url
   */
  public postCreateAddress = async (payload: ICreateAddressPayload) => {
    const response = await this.post<
    ICreateAddressResponseData,
      ICreateAddressPayload
    >(postCreateAddressUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

     /**
   * update customer address api url
   */
     public updateAddress = async (id: string, payload: IUpdateAddressPayload) => {
      const response = await this.put<IUpdateAddressResponseData, IUpdateAddressPayload>(
        updateAddressUrl(id), // `id` is correctly passed
        payload,
        {
          requiresAuth: false
        }
      );
    
      if (!response?.success) {
        throw response?.errorData;
      }
    
      return response?.data;
    };

      /**
   * This fetches the list of dashboard count on the Asrae Marketplace.
   */
  
  public fetchDashboardCount = async () => {
    const response = await this.get<IDashboardCountResponse>(
      fetchDashboardCountUrl(),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };


}

/**
 * This creates a new instance of the class. is th base Axios API client Class
 * wrapper for All User Accounts identity related requests like login, logout,
 * password reset, etc.
 */
export const COMMUNITY_CLIENT = CommunityClient.getClientInstance();
