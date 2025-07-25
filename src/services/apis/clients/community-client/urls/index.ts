/**
 * Interface defining the options required to generate the Azure B2C login URL.
 */
interface ILoginWithEmailAndPasswordUrlOptions {
  tenantName: string; // Name of the Azure B2C tenant
  policyName: string; // Name of the authentication policy
}

/**
 * Generates the login URL for Azure B2C authentication using email and password.
 * @param {ILoginWithEmailAndPasswordUrlOptions} options - Object containing tenantName and policyName.
 * @returns {string} The complete Azure B2C login URL.
 */
export const getLoginWithEmailAndPasswordToAzureB2CUrl = ({
  tenantName,
  policyName,
}: ILoginWithEmailAndPasswordUrlOptions) =>
  `https://${tenantName}.b2clogin.com/${tenantName}.onmicrosoft.com/oauth2/v2.0/token?p=${policyName}`;

/**
 * Fetches the URL to retrieve featured products.
 * @returns {string} API endpoint for fetching featured products.
 */
export const fetchAllFeatureProductsUrl = () => "/getFeatureProducts";

/**
 * Fetches the URL to retrieve all offers.
 * @returns {string} API endpoint for fetching offers.
 */
export const fetchAllOfferUrl = () => "/offers";

/**
 * Fetches the URL to retrieve all services.
 * @returns {string} API endpoint for fetching services.
 */

export const fetchAllServicesUrl = () => "/services";

/**
 * Fetches the URL to retrieve new arrivals products.
 * @returns {string} API endpoint for fetching new arrival products./services
 */
export const fetchAllNewArrivalsProductsUrl = () => "/getNewArrivalsProducts";

/**
 * Fetches the URL to retrieve trending products.
 * @returns {string} API endpoint for fetching trending products.
 */
export const fetchAllTrendingProductsUrl = () => "/getTrendingProducts";

/**
 * Fetches the URL to retrieve new arrival product list.
 * @returns {string} API endpoint for fetching new arrival list.
 */
export const fetchNewArrivalListUrl = () => "/products/new-arrivals";

/**
 * Fetches the URL to retrieve electronic range products.
 * @returns {string} API endpoint for fetching electronic products.
 */
export const fetchElectronicRangeListUrl = () => "/products/electronics";

/**
 * Fetches the URL to retrieve quick links.
 * @returns {string} API endpoint for fetching quick links.
 */
export const fetchQuickLinkListUrl = () => "/";

/**
 * Fetches the URL to retrieve support desk details.
 * @returns {string} API endpoint for fetching support desk information.
 */
export const fetchSupportDeskListUrl = () => "/";

/**
 * Fetches the URL to retrieve home page information.
 * @returns {string} API endpoint for fetching home info.
 */
export const fetchInfoHomeListUrl = () => "/";

/**
 * Fetches the URL to retrieve order history.
 * @returns {string} API endpoint for fetching order history.
 */
export const fetchOrderHistoryListUrl = () => `orders/customerOrders`;

/**
 * Fetches the URL to retrieve limited edition products.
 * @returns {string} API endpoint for fetching limited edition products.
 */
export const fetchLimitedEditionListUrl = () => "/offers";

/**
 * Fetches the URL to retrieve ultimate fashion products.
 * @returns {string} API endpoint for fetching ultimate fashion products.
 */
export const fetchUltimateFashionListUrl = () => "/";

/**
 * Fetches the URL to retrieve wishlist items.
 * @returns {string} API endpoint for fetching wishlist.
 */
export const fetchWishListUrl = () => "/favorites";

/**
 * Fetches the URL to retrieve clothing products.
 * @returns {string} API endpoint for fetching clothing products.
 */
export const fetchClothingListUrl = () => "/products/clothing";

/**
 * Fetches the URL to retrieve sub-services by ID.
 * @param {string} id - The ID of the sub-service.
 * @returns {string} API endpoint for fetching sub-services.
 */
export const fetchSubServicesUrl = (id: string) => `/admin/sub-services/${id}`;

/**
 * Fetches the URL to retrieve packages by ID.
 * @param {string} id - The ID of the package.
 * @returns {string} API endpoint for fetching packages.
 */
export const fetchPackagesUrl = (id: string) => `/admin/packages/${id}`;

/**
 * Fetches the URL to retrieve fresh picks.
 * @returns {string} API endpoint for fetching fresh picks.
 */
export const fetchFreshPicksListUrl = () => "/products/daily-delivered";

/**
 * Fetches the URL to retrieve the product listing.
 * @returns {string} API endpoint for fetching product listings.
 */
export const fetchProductListingUrl = () => "/products/listing";

/**
 * Fetches the URL to retrieve product details by ID.
 * @param {string} id - The ID of the product.
 * @returns {string} API endpoint for fetching product details.
 */
export const fetchProductDetailsUrl = (id: string) => `/products/${id}/details`;

// export const fetchProductFilterUrl = (id: string) =>
//   `/products/productFilter?${id}`;

export const fetchProductManagementListUrl = () => "/products/listing";

export const fetchVendorServiceListUrl = () => "/services";

export const postCreateServicesUrl = () => "/services/add-service";

export const postCreateVendorProductUrl = () => "/";

/**
 * Fetches the URL to filter products by ID.
 * @param {string} id - The ID of the product filter.
 * @returns {string} API endpoint for filtering products.
 */
export const fetchProductFilterUrl = (id: string) =>
  `/products/productFilter?${id}`;

/**
 * Fetches the URL for posting a new admin product category.
 * @returns {string} API endpoint for creating a new category.
 */
export const postAdminProductCategoryUrl = () => `/admin/categories`;

/**
 * Fetches the URL to add or remove a product from the wishlist.
 * @returns {string} API endpoint for modifying the wishlist.
 */
export const postAddRemoveWishListUrl = () => "/favorites/addRemoveFavorite";

/**
 * Fetches the URL to authenticate and login a user.
 * @returns {string} API endpoint for user login.
 */
export const loginUrl = () => "/auth/login";

/**
 * Fetches the URL to add or remove a product from the wishlist.
 * @returns {string} API endpoint for modifying the wishlist.
 */
export const postVendorInventoryUrl = () => "/vendor/add-inventory";
/**
 * Fetches the URL to add or remove a product from the wishlist.
 * @returns {string} API endpoint for modifying the wishlist.
 */
export const fetchVendorInventoryUrl = () => "/vendor/get-inventory";
/**
 * Fetches the URL to add or remove a product from the wishlist.
 * @returns {string} API endpoint for modifying the wishlist.
 */
export const fetchVendorInventoryDetailsbyIdUrl = (id: string) =>
  `/vendor/get-inventory/${id}`;
/**
 * Fetches the URL to add or remove a product from the wishlist.
 * @returns {string} API endpoint for modifying the wishlist.
 */
export const putVendorInventoryUrl = (id: string) =>
  `/vendor/update-inventory/${id}`;
/**
 * Fetches the URL to  remove a product from the Vendor Inventory.
 * @returns {string} API endpoint for modifying the Vendor Inventory.
 */
export const deleteVendorInventoryUrl = (id: string) =>
  `/vendor/delete-inventory/${id}`;
/**
 * Fetches the URL to add or remove a product from the support.
 * @returns {string} API endpoint for modifying the support.
 */
export const postCreateSupportUrl = () => "/support";
/**
 * Fetches the URL to get a product from the support.
 * @returns {string} API endpoint for modifying the support.
 */
export const fetchVendorSupportListUrl = () => "/support";
/**
 * Fetches the URL to get a product from the Vendor Brand List.
 * @returns {string} API endpoint for modifying the Vendor Brand List.
 */
export const fetchVendorBrandListUrl = () => "/vendor/brand";
/**
 * Fetches the URL to get product from the Vendor Get Order List.
 * @returns {string} API endpoint for modifying the Vendor Get Order List.
 */
export const fetchVendorGetOrderListUrl = () => "/orders/admin/all";
/**
 * Fetches the URL to get a product from the Booking List.
 * @returns {string} API endpoint for modifying the Booking List.
 */
export const fetchMyBookingListUrl = () => "/services/bookings";

export const postVendorCreateAccountUrl = () => "/";

export const fetchOrderDetailsListUrl = () => "/";

export const fetchGetAddressListUrl = () => "/";

export const fetchSavedCardListUrl = () => "/";

export const fetchCustomerGetOrderHistoryListUrl = () => "/";

export const postCreateCustomerAccountUrl = () => "/";

export const postCreateCustomerAddressUrl = () => "/";

export const postCreateCustomerSavedCardUrl = () => "/";

export const putVendorAccountUrl = () => "/updateProfile";

export const deleteVendorProductUrl = (id: string) => `/products/${id}`;

export const fetchGetVendorAccountUrl = () => "/getProfile";

export const putCustomerAccountUrl = () => "/updateProfile";

export const putVendorProductListUrl = () => "/";

/**
 * Fetches the URL to add a product from the Create Account.
 * @returns {string} API endpoint for modifying the Create Account.
 */
export const postCreateAccountUrl = () => "/";
/**
 * Fetches the URL to add or remove a product from the wishlist.
 * @returns {string} API endpoint for modifying the wishlist.
 */
export const postCreateServiceUrl = () => "/";
/**
 * Fetches the URL to add  product from the Create Product.
 * @returns {string} API endpoint for modifying the Create Product.
 */
export const postCreateProductUrl = () => "/products/create";

/**
 * Fetches the URL to get a Booking product from the Booking Details.
 * @returns {string} API endpoint for modifying the Booking Details.
 */
export const fetchBookingDetailsUrl = () => "/";
/**
 * Fetches the URL to get a Booking product from the Booking Details.
 * @returns {string} API endpoint for modifying the Booking Details.
 */
export const updateVendorServiceUrl = (id: string) => `/services/${id}`;
/**
 * Fetches the URL to get a Booking product from the Booking Details.
 * @returns {string} API endpoint for modifying the Booking Details.
 */
export const postCreateAccountsUrl = () => "/";
/**
 * Fetches the URL to get a Booking product from the Recent Order.
 * @returns {string} API endpoint for modifying the Recent Order.
 */
export const fetchVendorRecentOrderListUrl = () => "/orders/recent-orders";
/**
 * Fetches the URL to get a Booking product from the Recent Order.
 * @returns {string} API endpoint for modifying the Recent Order.
 */
export const fetchVendorOrderDetailsbyIdUrl = (id: string) => `/orders/${id}`;

/**
 * Fetches the URL to retrieve address .
 * @returns {string} API endpoint for fetching address.
 */
export const fetchAddressListUrl = (): string => "/addresses";

/**
 * Fetches the URL to  remove a address from the address list.
 * @returns {string} API endpoint for modifying the address list.
 */
export const deleteAddressUrl = (id: string): string => `/addresses/${id}`;

//add address api endpoint
export const postCreateAddressUrl = () => "/addresses/add";

//update address api endpoint
export const updateAddressUrl = (id: string): string => `/addresses/${id}`;

/**
 * Fetches the URL to retrieve dashboard count .
 */
export const fetchDashboardCountUrl = (): string => "/vendor/dashboard-counts";

/**
 * Fetches the URL to get a Booking product from the Recent Order.
 * @returns {string} API endpoint for modifying the Recent Order.
 */
export const fetchVendorOrderHistoryDetailsbyIdUrl = (id: string) =>
  `/orders/${id}`;

/**
 * Fetches the URL to get the Customer Save Card list.
 * @returns {string} API endpoint for fetching Customer Save Card.
 */

export const fetchCustomerSaveCardListUrl = () => "/cards";
/**
 * Fetches the URL to remove a card from the Customer Save Card list.
 * @returns {string} API endpoint for modifying the Customer Save Card list.
 */
export const deleteCustomerSaveCardUrl = (id: string) => `/cards/${id}`;

/**
 * Fetches the URL to add Credit card  from the save card.
 * @returns {string} API endpoint for modifying the save card.
 */
export const postCreateSaveCardUrl = () => "/cards/save";

export const fetchUserProfileUrl = () => "/getProfile";

export const fetchAdminReportCountUrl = () => "/admin/report-count";

export const fetchOrderReportBookingCountUrl = () =>
  "/admin/report/order-booking";

export const fetchAdminVendorListUrl = () => "/admin/vendor-list";

export const fetchAdminCustomerListUrl = () => "/admin/customer-list";
/**
 * Fetches the URL to retrieve dashboard count .
 */
export const adminDashboardCountUrl = (): string => "/admin/dashboard-stats";

/**
 * Fetches the URL to get a Booking product from the Admin Registrations.
 * @returns {string} API endpoint for modifying the Admin Registrations.
 */
export const fetchAdminRegistrationsUrl = () => "/admin/vendor-list";
/**
 * Fetches the URL to get product from the Vendor Get Order List.
 * @returns {string} API endpoint for modifying the Vendor Get Order List.
 */
export const fetchRefundListUrl = () => "/admin";
/**
 * Fetches the URL to get product from the Vendor Get Order List.
 * @returns {string} API endpoint for modifying the Vendor Get Order List.
 */
export const fetchBookingListUrl = () => "/bookings/bookings";
/**
 * Fetches the URL to get product from the Vendor Get Order List.
 * @returns {string} API endpoint for modifying the Vendor Get Order List.
 */
export const fetchServicesListUrl = () => "/services";

export const uploadImagesToS3Url = () => "/users/uploadToS3";

/**
 * Fetches the URL to  remove a product from the Vendor Inventory.
 * @returns {string} API endpoint for modifying the Vendor Inventory.
 */
export const deleteServiceUrl = (id: string) => `/services/${id}`;

export const fetchServiceDetailsUrl = (id: string) => `/services/${id}`;

//update booking status api endpoint
export const updateBookingStatusUrl = (id: string): string =>
  `/services/bookings/${id}/status`;

//get single booking by id
export const getBookingByIdUrl = (id: string): string =>
  `/services/bookings/${id}`;

/**
 * Fetches the URL to  remove a product from the Vendor Inventory.
 * @returns {string} API endpoint for modifying the Vendor Inventory.
 */
export const deleteBookingUrl = (id: string) => `/services/bookings/${id}`;

/**
 * Fetches the URL to  remove a product from the Vendor Inventory.
 * @returns {string} API endpoint for modifying the Vendor Inventory.
 */
export const deleteOrderUrl = (id: string) => `/orders/${id}`;

export const postCreateAddVendorUserUrl = () => "/admin/add-user";

export const deleteAdminVendorListUrl = (id: string) =>
  `/admin/delete-user/${id}`;

export const putVendorCustomerListUrl = (id: string): string =>
  `/admin/update-user/${id}`;
export const fetchVendorListUrl = () => "/admin/vendor-list";

export const fetchAdminAddUserbyIdUrl = (id: string) => `/admin/get-user/${id}`;

export const deleteProductsUrl = (id: string) => `/products/${id}`;

/**
forgot password send mail url
 */
export const sendMailUrl = () => "/auth/forgot-password";

/**
forgot password otpVerifyUrl
 */
export const otpVerifyUrl = () => "/auth/verify-otp";

/**
 forgot password resetPasswordUrl
 */
export const resetPasswordUrl = () => "/auth/reset-password";

/**
 change password url for user
 */
export const changePasswordUrl = () => "/users/changePassword";

export const postAddToCartUrl = () => "/products/cart";

export const fetchAllCartUrl = () => "/products/getCart";

export const postSupportMessageUrl = () => "/support";

export const fetchAllServiceListUrl = () => "/services";
export const putVendorProductUrl = (id: string): string => `/products/${id}`;
export const fetchVendorPRoductDetailsbyIdUrl = (id: string) =>
  `/products/${id}/details`;
export const postCreateBookingUrl = () => "/services/bookings";

// Category hooks.....
export const fetchAllCategoryUrl = () => "/admin/categories"; //Get

export const createCategoryUrl = () => "/admin/categories"; //post

export const getCategoryDetailByIdUrl = (id: string) =>
  `/admin/categories/${id}`; //get by id

export const updateCategoryUrl = (id: string) => `/admin/categories/${id}`; //put

export const deleteCategoryUrl = (id: string) => `/admin/categories/${id}`; //delete

// SubCategory hooks.....
export const fetchAllSubCategoryUrl = () => "/admin/subcategories"; //Get

export const createSubCategoryUrl = () => "/admin/subcategories"; //post

export const fetchSingleSubCategoryUrl = (id: string) =>
  `/admin/subcategories/${id}`; //get by id

export const updateSubCategoryUrl = (id: string) =>
  `/admin/subcategories/${id}`; //put

export const deleteSubCategoryUrl = (id: string) =>
  `/admin/subcategories/${id}`; //delete
export const updateAssignBookingVendorUrl = () =>
  `/services/bookings/assign-vendor`;
export const updateAssignOrderVendorUrl = () => `/orders/assign-order`;

export const postCreateBillingUrl = () => "/orders/create-order";

export const postCustomerRefundUrl = () => "/admin/refund-request";

export const fetchMyRefundListByIdUrl = (id: string) => `/admin/${id}`;

export const getNotificationsUrl = () => "/notifications"; //Get

export const markAsReadNotificationUrl = () => "/notifications/read-all"; //mark as read notification

export const deleteNotificationUrl = (id: string) => `/notifications/${id}`; //delete notification url

export const updateRegistrationStatusUrl = (id: string): string =>
  `/admin/update-user-status/${id}`;
export const fetchProductFilterListingUrl = (value: string) =>
  `/products/productFilter?category=${value}`;

export const updateBookingDeliveryStatusUrl = (id: string) =>
  `/services/bookings/${id}/order-status`;

export const updateOrderDeliveryStatusUrl = (id: string) =>
  `/orders/${id}/status`;

export const CancelOrderByIdUrl = (id: string) => `/orders/${id}/cancel`;
//create stripe payment url
export const postCreatePaymentUrl = () => "/payment/create-checkout-session";

//add address api endpoint
export const postCreateOfferUrl = () => "/offers";
/**
 * post register api url.
 * @returns url endpoint
 */
export const postUserRegisterUrl = () => "/auth/register-user";
/**
 * post register api url.
 * @returns url endpoint
 */
export const postVendorRegisterUrl = () => "auth/register-vendor";
// export const updateBookingDeliveryStatusUrl = (id: string) => `/orders/${id}`;

export const adminNewRegistrationCountUrl = (): string =>
  "admin/report/new-registrations";

export const adminTotalRevenueCountUrl = (months: string): string =>
  `admin/report/revenue?months=${months}`;

export const adminReportBookingCountUrl = (): string =>
  "admin/report/order-booking?month=2025-06";

export const adminSupportUrl = (): string => "/support";

export const deleteSupportUrl = (id: string) => `/support/${id}`;

export const fetchSupportListByIdUrl = (id: string) => `/support/${id}`;

export const getDownloadInvoiceUrl = (invoiceId: string) =>
  `/invoices/${invoiceId}`;
export const createDownloadInvoiceUrl = (invoiceId: string) =>
  `invoices/generate/${invoiceId}`;

export const getAllProductListingUrl = (filterData: string) =>
  `/products/search?query=?${filterData}`;

export const updateRefundStatusUrl = (id: string) => `/admin/${id}`;

export const updateSupportStatusUrl = (id: string) => `/support/${id}`;
/**
 * Fetches the URL to retrieve all Popular tag.
 * @returns {string} API endpoint for fetching Popular tag.
 */
export const fetchAllPopularTagUrl = () => "/product-tag";
/**
 * Fetches the URL to retrieve all Popular tag.
 * @returns {string} API endpoint for fetching Popular tag.
 */
export const fetchSubcategoryFilterListingUrl = (id: string) =>
  `/admin/subcategory/${id}`;
