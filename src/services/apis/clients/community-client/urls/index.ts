interface ILoginWithEmailAndPasswordUrlOptions {
  tenantName: string;
  policyName: string;
}
// TODO: replace with our own urls.
/**
 * Endpoint to be consumed by the user to login with their email and password
 * using the Azure B2C service.
 */
export const getLoginWithEmailAndPasswordToAzureB2CUrl = ({
  tenantName,
  policyName,
}: ILoginWithEmailAndPasswordUrlOptions) =>
  `https://${tenantName}.b2clogin.com/${tenantName}.onmicrosoft.com/oauth2/v2.0/token?p=${policyName}`;


export const fetchAllCategoryUrl = () => '/admin/categories';

// export const fetchAllSubCategoryUrl = () => `/admin/subcategories`;

export const fetchAllSubCategoryUrl = () => `/admin/subcategories`;

export const fetchSingleSubCategoryUrl = (id: string) => `/admin/subcategories/${id}`;

export const fetchAllFeatureProductsUrl = () => '/getFeatureProducts';

export const fetchAllOfferUrl = () => '/offers';

export const fetchAllServicesUrl = () => "/admin/services";

export const fetchAllNewArrivalsProductsUrl = () => '/getNewArrivalsProducts';

export const fetchAllTrendingProductsUrl = () => '/getTrendingProducts';

export const fetchNewArrivalListUrl = () => "/products/new-arrivals";

export const fetchElectronicRangeListUrl= () =>'/products/electronics'

export const fetchQuickLinkListUrl = () =>'/'

export const fetchSupportDeskListUrl = () =>'/'

export const fetchInfoHomeListUrl = () =>'/'

export const fetchOrderHistoryListUrl = () =>'/'

export const fetchLimitedEditionListUrl = () =>'/'

export const fetchUltimateFashionListUrl = () =>'/'

export const fetchWishListUrl = () => "/favorites";

export const fetchClothingListUrl = () =>'/products/clothing'

export const fetchSubServicesUrl = (id: string) => `/admin/sub-services/${id}`;

export const fetchPackagesUrl = (id: string) => `/admin/packages/${id}`;

export const fetchFreshPicksListUrl = () =>'/'

export const fetchProductListingUrl = () => "/products/listing";

export const fetchProductDetailsUrl = (id: string) => `/products/${id}/details`;

export const fetchProductFilterUrl = (id: string) =>
  `/products/productFilter?${id}`;

export const fetchProductManagementListUrl = () => "/products/listing";

export const fetchVendorServiceListUrl = () => "/admin/services";

export const postCreateServicesUrl = () => "/";

export const postCreateVendorProductUrl = () => "/";

