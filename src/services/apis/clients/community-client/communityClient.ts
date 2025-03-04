import { useAuthStore } from "@/services/stores";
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
} from "./urls";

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
    // TODO: Add our own login API
    const { activeSession } = useAuthStore.getState();
    return activeSession;
    /**
     * TODO: Check this API call example to call other API's
     */
    // const response = await this.post<
    //     ICustomerFeedbackResponse,
    //     ICustomerFeedbackRequestPayload,
    //     IServerResponseError
    //   >(postCustomerFeedbackRequestUrl(), payload, {
    //     requiresAuth: true,
    //   });

    //   if (!response?.success) {
    //     throw response?.errorData;
    //   }

    //   return response?.data?.data;
  };

  /**
   * This fetches the list of category on the carpet market platform.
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
   * This fetches the list of Sub-category on the carpet market platform.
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
  //  * This fetches the list of Sub-category on the carpet market platform.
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
   * This fetches the list of products on the carpet market platform.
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
   * This fetches the list of handmade carpet products on the carpet market platform.
   */
  public fetchAllOffer = async () => {
    const response = await this.get<IOfferResponse>(
      fetchAllOfferUrl(),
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
   * This fetches the list of new arrivals products on the carpet market platform.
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
   * This fetches the list of trending products on the carpet market platform.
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

  public fetchInfoHomeList = async () => {
    const response = await this.get<IInfoHomeResponse>(fetchInfoHomeListUrl(), {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  public fetchOrderHistoryList = async () => {
    const response = await this.get<IOrderHistoryResponse>(
      fetchOrderHistoryListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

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
   * This fetches the list of vintage carpet products on the carpet market platform.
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
}

/**
 * This creates a new instance of the class. is th base Axios API client Class
 * wrapper for All User Accounts identity related requests like login, logout,
 * password reset, etc.
 */
export const COMMUNITY_CLIENT = CommunityClient.getClientInstance();
