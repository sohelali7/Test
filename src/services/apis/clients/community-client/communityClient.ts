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
  IDeleteProductResponse,
  IUpdateInventoryResponsePayload,
  ICreateProductCategoryPayload,
  ICreateProductCategoryResponse,
  ICreateSupportPayload,
  IVendorSupportListResponse,
  IVendorBrandListResponse,
  ICreateSupportResponseData,
  IVendorGetOrderListResponse,
  IMyBookingListResponse,
  ICreateServicePayload,
  TCreateServiceResponseData,
  TCreateProductResponseData,
  IOrderDetailsListResponse,
  IGetAddressListResponse,
  ISavedCardListResponse,
  ICreateVendorAccountPayload,
  TCreateVendorAccountResponseData,
  ICustomerCreateAccountPayload,
  TCustomerCreateAccountResponseData,
  ICustomerGetOrderHistoryListResponse,
  ICustomerCreateAddressPayload,
  TCustomerCreateAddressResponseData,
  TCustomerCreateSavedCardResponseData,
  ICustomerCreateSavedCardPayload,
  IAddVendorAccountResponse,
  IUpdateAccountResponsePayload,
  IVendorDeleteProductResponse,
  IVendorAccountResponse,
  IUpdateCustomerAccountResponsePayload,
  IAddCustomerAccountResponse,
  IUpdateVendorProductListResponsePayload,
  IAddVendorProductListResponse,
  IGetBookingDetailsResponse,
  IVendorRecentOrderListResponse,
  IgetOrderDetailResponse,
  ICustomerAddressResponse,
  IDeleteAddressResponse,
  ICreateAddressPayload,
  ICreateAddressResponseData,
  IUpdateAddressResponseData,
  IUpdateAddressPayload,
  IDashboardCountResponse,
  IDeleteSaveCardResponse,
  ICustomerSaveCardResponse,
  IPostCustomerSaveCardResponsePayload,
  ILoginUserResponse,
  ICustomerSaveCardResponseData,
  TVendorInventoryResponseData,
  IUpdateVendorInventoryResponse,
  ILoginUserResponseData,
  IOrderReportBookingCountResponse,
  IAdminVendorListResponse,
  IAdminCustomerListResponse,
  IAdminRegistrationsLisResponse,
  IRefundListResponse,
  IServiceDetailsResponse,
  IPostAddVendorUserResponsePayload,
  IAddVendorUserResponseData,
  // IUpdateBookingStatusPayload,
  IUpdateBookingStatusResponseData,
  IDeleteVendorListResponse,
  IAddVendorCustomerListResponse,
  IUpdateVendorCustomerListResponseListIdWithPayload,
  TAddVendorCustomerListResponseData,
  TUploadImagesToS3Response,
  ISendMailPayload,
  ICommonApiResponse,
  IVerifyOtpPayload,
  IResetPasswordPayload,
  IAdminChangePasswordPayload,
  IVendorGetListResponse,
  IAddAdminUserResponse,
  IUpdateVendorProductResponsePayload,
  IPostAddCustomerUserResponsePayload,
  ICreateProductResponse,
  IAddVendorProductResponse,
  ProductFormData,
  IAddToCartResponsePayload,
  ICartItemResponse,
  ICartResponse,
  TSupportMessageResponseData,
  ISupportMessageResponsePayload,
  ISupportMessageResponse,
  IServicesListResponse,
  IUpdateSubCategoryPayload,
  IUpdateSubCategoryResponse,
  IDeleteSubCategoryResponse,
  ICreateSubCategoryPayload,
  ICreateSubCategoryResponse,
  IDeleteCategoryResponse,
  ICreateCategoryDetailResponse,
  ICreateCategoryPayload,
  ICreateCategoryResponse,
  IUpdateCategoryPayload,
  IUpdateCategoryResponse,
  IWishListGetResponse,
  ICreateBookingResponseData,
  ICreateBookingPayload,
  IAdmingetBookingDetailResponse,
  IDeleteOrderResponse,
  IUpdateVendorPayload,
  IUpdateVendorResponse,
  IUpdateOrderVendorResponse,
  IUpdateOrderVendorPayload,
  ICreateBillingPayload,
  ICreateBillingResponseData,
  IUpdateVendorServiceResponseData,
  IUpdateVendorSreviceResponsePayload,
  ICustomerRefundResponsePayload,
  TCustomerRefundResponseData,
  IMyRefundListResponse,
  INotificationsResponse,
  ICreatePaymentPayload,
  ICreatePaymentResponseData,
  IUpdateRegistrationStatusResponseData,
  IUpdateRegistrationStatusPayload,
  IUpdateBookingDeliveryStatusPayload,
  IUpdateBookingStatusPayload,
  IUpdateOrderDeliveryStatusPayload,
  IUpdateOrderDeliveryStatusResponseData,
  ICancelOrderResponse,
  IDiscountDataPayload,
  IDiscountDataResponseData,
  IRegisterCleanerRequestPayload,
  IRegisterResponse,
  IRegisterVendorRequestPayload,
  INewRegistrationCountResponse,
  ITotalRevenueCountResponse,
  IReportBookingCountResponse,
  ISupportResponse,
  IDeleteSupportResponse,
  ISupportListResponse,
  IDownloadInvoiceResponseData,
  ICreateDownloadInvoiceResponseData,
  IProductSearchFilterResponse,
  IUpdateRefundStatusPayload,
  IUpdateRefundStatusResponseData,
  IUpdateSupportStatusPayload,
  IUpdateSupportStatusResponseData,
  IPopularTagResponse,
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
  fetchOrderDetailsListUrl,
  fetchGetAddressListUrl,
  fetchSavedCardListUrl,
  postVendorCreateAccountUrl,
  fetchCustomerGetOrderHistoryListUrl,
  postCreateCustomerAccountUrl,
  postCreateCustomerAddressUrl,
  postCreateCustomerSavedCardUrl,
  putVendorAccountUrl,
  deleteVendorProductUrl,
  fetchGetVendorAccountUrl,
  putCustomerAccountUrl,
  putVendorProductListUrl,
  // putVendorAccountUrl,
  fetchBookingDetailsUrl,
  postCreateAccountsUrl,
  fetchVendorRecentOrderListUrl,
  fetchVendorOrderDetailsbyIdUrl,
  fetchAddressListUrl,
  deleteAddressUrl,
  postCreateAddressUrl,
  updateAddressUrl,
  fetchDashboardCountUrl,
  deleteCustomerSaveCardUrl,
  fetchCustomerSaveCardListUrl,
  postCreateSaveCardUrl,
  fetchUserProfileUrl,
  fetchVendorOrderHistoryDetailsbyIdUrl,
  fetchAdminReportCountUrl,
  fetchOrderReportBookingCountUrl,
  fetchAdminVendorListUrl,
  fetchAdminCustomerListUrl,
  adminDashboardCountUrl,
  fetchAdminRegistrationsUrl,
  fetchRefundListUrl,
  fetchBookingListUrl,
  deleteServiceUrl,
  fetchServiceDetailsUrl,
  updateBookingStatusUrl,
  getBookingByIdUrl,
  deleteBookingUrl,
  postCreateAddVendorUserUrl,
  deleteAdminVendorListUrl,
  putVendorCustomerListUrl,
  uploadImagesToS3Url,
  sendMailUrl,
  changePasswordUrl,
  resetPasswordUrl,
  fetchVendorListUrl,
  fetchAdminAddUserbyIdUrl,
  otpVerifyUrl,
  putVendorProductUrl,
  fetchVendorPRoductDetailsbyIdUrl,
  postAddToCartUrl,
  fetchAllCartUrl,
  postSupportMessageUrl,
  fetchAllServiceListUrl,
  postCreateBookingUrl,
  updateSubCategoryUrl,
  deleteSubCategoryUrl,
  createSubCategoryUrl,
  deleteCategoryUrl,
  getCategoryDetailByIdUrl,
  createCategoryUrl,
  updateCategoryUrl,
  deleteOrderUrl,
  updateAssignOrderVendorUrl,
  postCreateBillingUrl,
  updateAssignBookingVendorUrl,
  updateVendorServiceUrl,
  postCustomerRefundUrl,
  fetchMyRefundListByIdUrl,
  getNotificationsUrl,
  updateRegistrationStatusUrl,
  fetchProductFilterListingUrl,
  postCreatePaymentUrl,
  updateBookingDeliveryStatusUrl,
  updateOrderDeliveryStatusUrl,
  CancelOrderByIdUrl,
  markAsReadNotificationUrl,
  postCreateOfferUrl,
  postUserRegisterUrl,
  postVendorRegisterUrl,
  adminNewRegistrationCountUrl,
  adminTotalRevenueCountUrl,
  adminReportBookingCountUrl,
  adminSupportUrl,
  deleteSupportUrl,
  fetchSupportListByIdUrl,
  getDownloadInvoiceUrl,
  createDownloadInvoiceUrl,
  getAllProductListingUrl,
  updateRefundStatusUrl,
  updateSupportStatusUrl,
  fetchAllPopularTagUrl,
  fetchSubcategoryFilterListingUrl,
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

  public fetchUserProfileList = async (token: string) => {
    const response = await this.get<ILoginUserResponseData>(
      fetchUserProfileUrl(),
      {
        accessToken: token,
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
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
    const profileData = await this.fetchUserProfileList(
      response.data.access_token
    );

    return { data: response?.data, profileData: profileData?.data };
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

  /**
   * This fetches the list of Wish List on the Asrae Marketplace.
   */
  public fetchWishList = async () => {
    const response = await this.get<IWishListGetResponse>(fetchWishListUrl(), {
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

    console.log("data1", response?.data.product);
    return response?.data.product;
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
    return response?.data;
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
    const response = await this.get<IAddVendorAccountResponse>(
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
      TVendorInventoryResponseData,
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
      IUpdateVendorInventoryResponse,
      IVendorInventoryResponsePayload
    >(putVendorInventoryUrl(id), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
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

  /**
   * Fetches the list of vendor support items from the backend.
   *
   * @returns {Promise<IVendorSupportListResponse>} A promise resolving to the vendor support list data.
   * @throws {any} Throws an error if the request fails or the response is not successful.
   */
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

  /**
   * Fetches the list of vendor brands from the backend.
   *
   * @returns {Promise<IVendorBrandListResponse>} A promise resolving to the vendor brand list data.
   * @throws {any}
   */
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
  //////////////
  public fetchGetOrderList = async () => {
    const response = await this.get<IVendorGetOrderListResponse>(
      fetchVendorGetOrderListUrl(),
      {
        requiresAuth: false,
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

  public postVendorCreateAccount = async (
    payload: ICreateVendorAccountPayload
  ) => {
    const response = await this.post<
      TCreateVendorAccountResponseData,
      ICreateVendorAccountPayload
    >(postVendorCreateAccountUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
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

  public postCreateProduct = async (payload: ProductFormData) => {
    const response = await this.post<
      TCreateProductResponseData,
      ProductFormData
    >(postCreateProductUrl(), payload, {
      requiresAuth: true,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  public fetchOrderDetailsList = async () => {
    const response = await this.get<IOrderDetailsListResponse>(
      fetchOrderDetailsListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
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

  /**
   * Fetches the list of customer addresses.
   * @returns {Promise<IGetAddressListResponse>} A promise that resolves to the list of saved addresses.
   * @throws {Error} Throws an error if the API request fails.
   */
  public fetchGetAddressList = async () => {
    const response = await this.get<IGetAddressListResponse>(
      fetchGetAddressListUrl(),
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
   * Fetches the list of saved customer cards.
   * @returns {Promise<ISavedCardListResponse>} A promise that resolves to the saved card list data.
   * @throws {Error} Throws an error if the API request fails.
   */

  public fetchSavedCardList = async () => {
    const response = await this.get<ISavedCardListResponse>(
      fetchSavedCardListUrl(),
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
   * Creates a new customer account with the provided payload.
   * @param {ICustomerCreateAccountPayload} payload - The data required to create a new customer account.
   * @returns {Promise<TCustomerCreateAccountResponseData>} A promise that resolves to the response data of the created account.
   * @throws {Error} Throws an error if the API request fails.
   */

  public postCreateCustomerAccount = async (
    payload: ICustomerCreateAccountPayload
  ) => {
    const response = await this.post<
      TCustomerCreateAccountResponseData,
      ICustomerCreateAccountPayload
    >(
      postCreateCustomerAccountUrl(),
      payload,

      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  public updateServices = async ({
    id,
    payload,
  }: IUpdateVendorSreviceResponsePayload) => {
    const response = await this.put<
      IUpdateVendorServiceResponseData,
      ICreateServicesPayload
    >(updateVendorServiceUrl(id), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  /**
   * Fetches the order history list for a customer.
   * @returns {Promise<ICustomerGetOrderHistoryListResponse>} A promise that resolves to the customer's order history list.
   * @throws {Error} Throws an error if the API request fails.
   */

  public fetchCustomerGetOrderHistoryList = async () => {
    const response = await this.get<ICustomerGetOrderHistoryListResponse>(
      fetchCustomerGetOrderHistoryListUrl(),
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
   * Adds a new customer address with the provided payload.
   * @param {ICustomerCreateAddressPayload} payload - The data required to create a new customer address.
   * @returns {Promise<TCustomerCreateAddressResponseData>} A promise that resolves to the response data of the added address.
   * @throws {Error} Throws an error if the API request fails.
   */

  public postAddCustomerAddress = async (
    payload: ICustomerCreateAddressPayload
  ) => {
    const response = await this.post<
      TCustomerCreateAddressResponseData,
      ICustomerCreateAddressPayload
    >(postCreateCustomerAddressUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  public postCreateAccount = async (payload: ICreateVendorAccountPayload) => {
    const response = await this.post<
      TCreateVendorAccountResponseData,
      ICreateVendorAccountPayload
    >(postCreateAccountsUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  /**
   * Creates and saves a customer's card with the provided payload.
   * @param {ICustomerCreateSavedCardPayload} payload - The data required to create and save the customer's card.
   * @returns {Promise<TCustomerCreateSavedCardResponseData>} A promise that resolves to the response data of the saved card.
   * @throws {Error} Throws an error if the API request fails.
   */

  public postCreateCustomerSavedCard = async (
    payload: ICustomerCreateSavedCardPayload
  ) => {
    const response = await this.post<
      TCustomerCreateSavedCardResponseData,
      ICustomerCreateSavedCardPayload
    >(postCreateCustomerSavedCardUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  /**
   * Updates a vendor account with the provided payload.
   * @param {IUpdateAccountResponsePayload} payload - The data to update the vendor account.
   * @returns {Promise<IAddVendorAccountResponse>} A promise that resolves to the updated vendor account response.
   * @throws {Error} Throws an error if the API request fails.
   */

  public putVendorAccount = async (payload: IUpdateAccountResponsePayload) => {
    const response = await this.put<
      IAddVendorAccountResponse,
      IUpdateAccountResponsePayload
    >(putVendorAccountUrl(), payload, {
      requiresAuth: true,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data.data;
  };

  /**
   * This function delete product by Id
   * @param id Type of string
   * @returns Successfully message
   */
  public deleteProductById = async (id: string) => {
    const response = await this.del<IVendorDeleteProductResponse>(
      deleteVendorProductUrl(id),
      {
        requiresAuth: true,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  /**
   * This function fetches the list of vendor accounts.
   * @returns {Promise<IVendorAccount[]>} A promise that resolves to the list of vendor accounts.
   * @throws {Error} Throws an error if the API request fails.
   */

  public fetchGetAccountList = async () => {
    const response = await this.get<IVendorAccountResponse>(
      fetchGetVendorAccountUrl(),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  public fetchRecentOrderList = async () => {
    const response = await this.get<IVendorRecentOrderListResponse>(
      fetchVendorRecentOrderListUrl(),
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
   * This function updates a customer account with the provided payload.
   * @param {IUpdateCustomerAccountResponsePayload} payload - The data to update the customer account.
   * @returns {Promise<IAddCustomerAccountResponse>} A promise that resolves to the updated customer account response.
   * @throws {Error} Throws an error if the API request fails.
   */

  public putCustomerAccount = async (
    payload: IUpdateCustomerAccountResponsePayload
  ) => {
    const response = await this.put<
      IAddCustomerAccountResponse,
      IUpdateCustomerAccountResponsePayload
    >(putCustomerAccountUrl(), payload, {
      requiresAuth: true,
    });

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data.data;
  };

  /**
   * This function updates the vendor product list with the provided payload.
   * @param {IUpdateVendorProductListResponsePayload} payload - The data to update the vendor product list.
   * @returns {Promise<IAddVendorProductListResponse>} A promise that resolves to the updated vendor product list response.
   * @throws {Error} Throws an error if the API request fails.
   */

  public putVendorProductList = async (
    payload: IUpdateVendorProductListResponsePayload
  ) => {
    const response = await this.put<
      IAddVendorProductListResponse,
      IUpdateVendorProductListResponsePayload
    >(putVendorProductListUrl(), payload, {
      requiresAuth: true,
    });

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data.data;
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
   * This fetches all the previously raised for Vendor Order History Details by Id.
   */

  public fetchVendorOrderHistoryDetailsbyId = async (id: string) => {
    const response = await this.get<IgetOrderDetailResponse>(
      fetchVendorOrderHistoryDetailsbyIdUrl(id),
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
      console.log("object", response);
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
   * This delete all the previously raised for customer save Card .
   */
  public deleteSaveCardById = async (id: string) => {
    const response = await this.del<IDeleteSaveCardResponse>(
      deleteCustomerSaveCardUrl(id),
      {
        requiresAuth: true,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };
  /**
   * This fetches the list of Clothing List on the Asrae Marketplace.
   */
  public fetchSaveCardList = async () => {
    const response = await this.get<ICustomerSaveCardResponse>(
      fetchCustomerSaveCardListUrl(),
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

  public postCreateSaveCard = async (
    payload: IPostCustomerSaveCardResponsePayload
  ) => {
    const response = await this.post<
      ICustomerSaveCardResponseData,
      IPostCustomerSaveCardResponsePayload
    >(postCreateSaveCardUrl(), payload, {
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
    const response = await this.put<
      IUpdateAddressResponseData,
      IUpdateAddressPayload
    >(
      updateAddressUrl(id), // `id` is correctly passed
      payload,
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
  ////////////////////admin///////////////////////////////////////
  public adminDashboardCount = async () => {
    const response = await this.get<IDashboardCountResponse>(
      adminDashboardCountUrl(),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  public fetchAdminReportCount = async () => {
    const response = await this.get<IDashboardCountResponse>(
      fetchAdminReportCountUrl(),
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
   * This fetches the list of dashboard count on the Asrae Marketplace.
   */
  public fetchRegistrationsList = async () => {
    const response = await this.get<IAdminRegistrationsLisResponse>(
      fetchAdminRegistrationsUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  public fetchAdminOrderReportBookingCount = async () => {
    const response = await this.get<IOrderReportBookingCountResponse>(
      fetchOrderReportBookingCountUrl(),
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
   * update customer address api url
   */
  public updateBookingStatus = async (
    id: string,
    payload: IUpdateBookingStatusPayload
  ) => {
    const response = await this.put<
      IUpdateBookingStatusResponseData,
      IUpdateBookingStatusPayload
    >(updateBookingStatusUrl(id), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  public fetchBookingDetailsByIdList = async (id: string) => {
    const response = await this.get<IAdmingetBookingDetailResponse>(
      getBookingByIdUrl(id),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  public fetchGetRefundList = async () => {
    const response = await this.get<IRefundListResponse>(fetchRefundListUrl(), {
      requiresAuth: false,
    });
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  public fetchAdminVendorList = async () => {
    const response = await this.get<IAdminVendorListResponse>(
      fetchAdminVendorListUrl(),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  public fetchAdminCustomerList = async () => {
    const response = await this.get<IAdminCustomerListResponse>(
      fetchAdminCustomerListUrl(),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  public fetchGetBookingList = async () => {
    const response = await this.get<IVendorGetOrderListResponse>(
      fetchBookingListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  public deleteServiceById = async (id: string) => {
    const response = await this.del<IDeleteProductResponse>(
      deleteServiceUrl(id),
      {
        requiresAuth: true,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  public fetchServiceDetails = async (id: string) => {
    const response = await this.get<IServiceDetailsResponse>(
      fetchServiceDetailsUrl(id),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  public deleteBookingById = async (id: string) => {
    const response = await this.del<IDeleteProductResponse>(
      deleteBookingUrl(id),
      {
        requiresAuth: true,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  public postAddVendorUser = async (
    payload:
      | IPostAddVendorUserResponsePayload
      | IPostAddCustomerUserResponsePayload
  ) => {
    const response = await this.post<
      IAddVendorUserResponseData,
      IPostAddVendorUserResponsePayload | IPostAddCustomerUserResponsePayload
    >(postCreateAddVendorUserUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data.data;
  };

  public deleteVendorListById = async (id: string) => {
    const response = await this.del<IDeleteVendorListResponse>(
      deleteAdminVendorListUrl(id),
      {
        requiresAuth: true,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  public putVendorCustomerList = async ({
    id,
    payload,
  }: IUpdateVendorCustomerListResponseListIdWithPayload) => {
    const response = await this.put<
      IAddVendorCustomerListResponse,
      TAddVendorCustomerListResponseData
    >(putVendorCustomerListUrl(id), payload, {
      requiresAuth: true,
    });

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  public fetchVendorList = async () => {
    const response = await this.get<IVendorGetListResponse>(
      fetchVendorListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  public fetchAdminAddUserbyIdList = async (id: string) => {
    const response = await this.get<IAddAdminUserResponse>(
      fetchAdminAddUserbyIdUrl(id),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  public updateProducts = async ({
    id,
    payload,
  }: IUpdateVendorProductResponsePayload) => {
    const response = await this.put<IAddVendorProductResponse, ProductFormData>(
      putVendorProductUrl(id),
      payload,
      {
        requiresAuth: true,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };
  /**
   * This function is used to make the API call to the server to upload the images
   * to the S3 bucket and return an array of uploaded image URLs.
   */
  public uploadImagesToS3 = async (formData: FormData) => {
    const response = await this.post<
      TUploadImagesToS3Response,
      FormData,
      IApiError
    >(uploadImagesToS3Url(), formData, {
      requiresAuth: false,
      headers: {
        "Content-Type": "multipart/form-data", // Ensure the correct headers for form-data
      },
    });

    // Handle error if the API call fails
    if (!response?.success) {
      throw response?.errorData;
    }

    // Return the array of uploaded image URLs
    return response?.data?.data;
  };

  /**
  forgot password sendMail
   */
  public sendMail = async (payload: ISendMailPayload) => {
    const response = await this.post<
      ICommonApiResponse,
      ISendMailPayload,
      IApiError
    >(sendMailUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.error;
    }
    return response?.data;
  };
  /**
  forgot password otpVerify
   */
  public otpVerify = async (payload: IVerifyOtpPayload) => {
    const response = await this.post<
      ICommonApiResponse,
      IVerifyOtpPayload,
      IApiError
    >(otpVerifyUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.error;
    }
    return response?.data;
  };
  /**
  forgot password resetPassword
   */
  public resetPassword = async (payload: IResetPasswordPayload) => {
    const response = await this.post<
      ICommonApiResponse,
      IResetPasswordPayload,
      IApiError
    >(resetPasswordUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.error;
    }
    return response?.data;
  };

  /**
change password for user
*/
  public changePassword = async (payload: IAdminChangePasswordPayload) => {
    const response = await this.post<
      ICommonApiResponse,
      IAdminChangePasswordPayload,
      IApiError
    >(changePasswordUrl(), payload, {
      requiresAuth: true,
    });

    if (!response?.success) {
      throw response?.error;
    }
    return response?.data.data;
  };
  public fetchVendorProductDetailsbyId = async (id: string) => {
    const response = await this.get<ICreateProductResponse>(
      fetchVendorPRoductDetailsbyIdUrl(id),
      {
        requiresAuth: true,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.product;
  };

  public postAddToCart = async (payload: IAddToCartResponsePayload) => {
    const response = await this.post<
      ICartItemResponse,
      IAddToCartResponsePayload
    >(postAddToCartUrl(), payload, {
      requiresAuth: true,
    });
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  public fetchAllCart = async () => {
    const response = await this.get<ICartResponse>(fetchAllCartUrl(), {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data.data;
  };
  public postCreateBooking = async (payload: ICreateBookingPayload) => {
    const response = await this.post<
      ICreateBookingResponseData,
      ICreateBookingPayload
    >(postCreateBookingUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  public postSupportMessage = async (
    payload: ISupportMessageResponsePayload
  ) => {
    const response = await this.post<
      TSupportMessageResponseData,
      ISupportMessageResponsePayload
    >(postSupportMessageUrl(), payload, {
      requiresAuth: true,
    });
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  public fetchAllSupportMessage = async () => {
    const response = await this.get<ISupportMessageResponse>(
      fetchAllServicesUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  public fetchAllServiceList = async () => {
    const response = await this.get<IServicesListResponse>(
      fetchAllServiceListUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  // POST Category

  public postCreateCategory = async (payload: ICreateCategoryPayload) => {
    const response = await this.post<ICreateCategoryResponse>(
      createCategoryUrl(),
      payload,
      { requiresAuth: false }
    );

    if (!response?.success) {
      throw response;
    }
    return response?.data;
  };

  // get by id Category

  public getCategoryDetailById = async (id: string) => {
    const response = await this.get<ICreateCategoryDetailResponse>(
      getCategoryDetailByIdUrl(id),
      {
        requiresAuth: false,
      }
    );

    const isMock = true;

    if (!response?.success && !isMock) {
      throw response?.errorData;
    }

    // TODO: Remove this comment once the isMock is removed above.
    return response;
  };

  // update category
  public updateCategory = async ({ id, payload }: IUpdateCategoryPayload) => {
    const response = await this.patch<IUpdateCategoryResponse>(
      updateCategoryUrl(id),
      payload
    );

    if (!response?.success) {
      throw response.error;
    }
    return response?.data;
  };

  // delete category
  public deleteCategory = async (id: string) => {
    const response = await this.del<IDeleteCategoryResponse>(
      deleteCategoryUrl(id)
    );

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  // Post Sub category
  public createSubCategory = async (payload: ICreateSubCategoryPayload) => {
    const response = await this.post<ICreateSubCategoryResponse>(
      createSubCategoryUrl(),
      payload,
      { requiresAuth: false }
    );

    if (!response?.success) {
      throw response;
    }
    return response?.data;
  };
  // update sub category

  public updateSubCategory = async ({
    id,
    payload,
  }: IUpdateSubCategoryPayload) => {
    const response = await this.patch<IUpdateSubCategoryResponse>(
      updateSubCategoryUrl(id),
      payload
    );

    if (!response?.success) {
      throw response.error;
    }
    return response?.data;
  };

  // delete sub category
  public deleteSubCategory = async (id: string) => {
    const response = await this.del<IDeleteSubCategoryResponse>(
      deleteSubCategoryUrl(id)
    );

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  public deleteOrderById = async (id: string) => {
    const response = await this.del<IDeleteOrderResponse>(deleteOrderUrl(id), {
      requiresAuth: true,
    });
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  public updateAssignVendor = async (payload: IUpdateVendorPayload) => {
    const response = await this.patch<
      IUpdateVendorResponse,
      IUpdateVendorPayload
    >(updateAssignBookingVendorUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };
  public updateAssignOrderVendor = async (
    payload: IUpdateOrderVendorPayload
  ) => {
    const response = await this.post<
      IUpdateOrderVendorResponse,
      IUpdateOrderVendorPayload
    >(updateAssignOrderVendorUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };
  public postCreateBilling = async (payload: ICreateBillingPayload) => {
    const response = await this.post<
      ICreateBillingResponseData,
      ICreateBillingPayload
    >(postCreateBillingUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  public postCustomerRefund = async (
    payload: ICustomerRefundResponsePayload
  ) => {
    const response = await this.post<
      TCustomerRefundResponseData,
      ICustomerRefundResponsePayload
    >(postCustomerRefundUrl(), payload, {
      requiresAuth: true,
    });
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  public fetchRefundDetailsByIdList = async (id: string) => {
    const response = await this.get<IMyRefundListResponse>(
      fetchMyRefundListByIdUrl(id),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  //get notification
  public getNotifications = async () => {
    const response = await this.get<INotificationsResponse>(
      getNotificationsUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data.data;
  };

  public fetchProductFilterListing = async (value: string) => {
    const response = await this.get<IProductListingResponse>(
      fetchProductFilterListingUrl(value),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  // create stripe payment function
  public postCreatePayment = async (payload: ICreatePaymentPayload) => {
    const response = await this.post<
      ICreatePaymentResponseData,
      ICreatePaymentPayload
    >(postCreatePaymentUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  public updateBookingDeliveryStatus = async (
    id: string,
    payload: IUpdateBookingDeliveryStatusPayload
  ) => {
    const response = await this.put<
      IUpdateBookingStatusResponseData,
      IUpdateBookingDeliveryStatusPayload
    >(updateBookingDeliveryStatusUrl(id), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  public updateOrderDeliveryStatus = async (
    id: string,
    payload: IUpdateOrderDeliveryStatusPayload
  ) => {
    const response = await this.put<
      IUpdateOrderDeliveryStatusResponseData,
      IUpdateOrderDeliveryStatusPayload
    >(updateOrderDeliveryStatusUrl(id), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };
  public updateRegistrationStatus = async (
    id: string,
    payload: IUpdateRegistrationStatusPayload
  ) => {
    const response = await this.put<
      IUpdateRegistrationStatusResponseData,
      IUpdateRegistrationStatusPayload
    >(
      updateRegistrationStatusUrl(id), // `id` is correctly passed
      payload,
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
   * Marks all notifications as read.
   * @returns {Promise<INotificationsResponse>} A promise that resolves when notifications are marked as read.
   * @throws {Error} Throws an error if the API request fails.
   */
  public updateMarkAsReadNotification = async () => {
    const response = await this.patch<INotificationsResponse, void>(
      markAsReadNotificationUrl(),
      undefined,
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  public CancelOrderById = async (id: string) => {
    const response = await this.put<ICancelOrderResponse>(
      CancelOrderByIdUrl(id),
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
   * add limited edition offer api url
   */
  public postCreateLimitedOffer = async (payload: IDiscountDataPayload) => {
    const response = await this.post<
      IDiscountDataResponseData,
      IDiscountDataPayload
    >(postCreateOfferUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  public adminNewRegistrationCount = async () => {
    const response = await this.get<INewRegistrationCountResponse>(
      adminNewRegistrationCountUrl(),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  public adminTotalRevenueCount = async (months: string) => {
    const response = await this.get<ITotalRevenueCountResponse>(
      adminTotalRevenueCountUrl(months),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  public adminReportBookingCount = async () => {
    const response = await this.get<IReportBookingCountResponse>(
      adminReportBookingCountUrl(),
      {
        requiresAuth: false,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  public adminSupport = async () => {
    const response = await this.get<ISupportResponse>(adminSupportUrl(), {
      requiresAuth: false,
    });
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data?.data;
  };

  public deleteSupportById = async (id: string) => {
    const response = await this.del<IDeleteSupportResponse>(
      deleteSupportUrl(id),
      {
        requiresAuth: true,
      }
    );
    if (!response?.success) {
      throw response?.errorData;
    }
    return response?.data;
  };

  public userRegister = async (payload: IRegisterCleanerRequestPayload) => {
    const response = await this.post<
      IRegisterResponse,
      IRegisterCleanerRequestPayload,
      IApiError
    >(postUserRegisterUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.error;
    }

    return response?.data;
  };

  public vendorRegister = async (payload: IRegisterVendorRequestPayload) => {
    const response = await this.post<
      IRegisterResponse,
      IRegisterVendorRequestPayload,
      IApiError
    >(postVendorRegisterUrl(), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.error;
    }

    return response?.data;
  };

  /**
   * This fetches the list of All Popular Tag on the Asrae Marketplace.
   */
  public fetchAllPopularTag = async () => {
    const response = await this.get<IPopularTagResponse>(
      fetchAllPopularTagUrl(),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data.data;
  };
  public fetchSupportDetailsByIdList = async (id: string) => {
    const response = await this.get<ISupportListResponse>(
      fetchSupportListByIdUrl(id),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data?.data;
  };

  public postDownloadInvoice = async (payload: string) => {
    const response = await this.post<IDownloadInvoiceResponseData>(
      getDownloadInvoiceUrl(payload),
      {
        requiresAuth: true,
      }
    );

    if (!response?.success) {
      throw response?.error;
    }

    // TODO: Remove this comment once the isMock is removed above.
    return response?.data?.data;
  };

  public postCreateDownloadInvoice = async (payload: string) => {
    const response = await this.post<ICreateDownloadInvoiceResponseData>(
      createDownloadInvoiceUrl(payload),
      {
        requiresAuth: true,
      }
    );

    if (!response?.success) {
      throw response?.error;
    }

    // TODO: Remove this comment once the isMock is removed above.
    return response?.data?.data;
  };

  public getAllProductListingFilter = async (data: string) => {
    const response = await this.get<IProductSearchFilterResponse>(
      getAllProductListingUrl(data),
      {
        requiresAuth: false,
      }
    );

    if (!response?.success) {
      throw response?.errorData;
    }

    // TODO: Remove this comment once the isMock is removed above.
    return response?.data.data;
  };

  public updateRefundStatus = async (
    id: string,
    payload: IUpdateRefundStatusPayload
  ) => {
    const response = await this.put<
      IUpdateRefundStatusResponseData,
      IUpdateRefundStatusPayload
    >(updateRefundStatusUrl(id), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  public updateSupportStatus = async (
    id: string,
    payload: IUpdateSupportStatusPayload
  ) => {
    const response = await this.put<
      IUpdateSupportStatusResponseData,
      IUpdateSupportStatusPayload
    >(updateSupportStatusUrl(id), payload, {
      requiresAuth: false,
    });

    if (!response?.success) {
      throw response?.errorData;
    }

    return response?.data;
  };

  public fetchSubcategoryFilterListing = async (id: string) => {
    const response = await this.get<IProductSearchFilterResponse>(
      fetchSubcategoryFilterListingUrl(id),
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
