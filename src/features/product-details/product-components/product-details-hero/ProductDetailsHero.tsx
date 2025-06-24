"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { productImageData } from "@/constants/product-details-hero";
import { Icons } from "@/constants/product-details-hero";
import { Button, Rating } from "@/components";
import { RiShoppingBag3Fill } from "react-icons/ri";
import { HeartIcon } from "@/features/icons";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import {
  ICreateWishListPayload,
  ICreateWishListResponseData,
  IProductDetails,
  TCart,
  // TClothingProduct,
  useAddRemoveFavoriteMutation,
  useAuthStore,
  useCartStore,
  // useProductDetailsQuery,
} from "@/services";
import {  useRouter } from "next/navigation";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";

interface IProductCardProps {
  product: IProductDetails;
}

export function ProductDetailsHero({ product }: IProductCardProps) {
  const router = useRouter();
  const { addItem } = useCartStore();
  const { activeSession } = useAuthStore();
  // const { productId } = useParams<{ productId: string }>();
  // const id = productId as string;

  // const { isError, isLoading, data } = useProductDetailsQuery(id);

  // const product = data;
  // // console.log("vednorID", product?.vendorId?.id);

  // const hasNoData = !product;

  // const shouldRenderFallback = isLoading || isError || hasNoData;

  // State to manage selected imag

  const [selectedImage, setSelectedImage] = useState(product?.gallery[0] || "");

  // State to manage product details including quantity
  const [productData, setProductData] = useState({ ...product, quantity: 1 });
  const [isFavorite, setIsFavorite] = useState(product?.isFavorite ?? false);

  // Calculate subtotal price
  const subtotal: number = productData?.price || 1 * productData.quantity;

  // Function to update quantity with min limit of 1
  const updateQuantity = (change: number) => {
    setProductData((prevProduct) => ({
      ...prevProduct,
      quantity: Math.max(1, prevProduct.quantity + change),
    }));
  };

  const toggleFavorite = async () => {
    if (!activeSession?.user) {
      router.push("/sign-in");
      return;
    }

    setIsFavorite((prev) => !prev);
    const action = isFavorite ? "remove" : "add";
    const body: ICreateWishListPayload = {
      productId: product.id,
      action: action,
    };
    onCreateWishList(body);
  };

  const handleFavouriteSuccessCallback = (
    product: ICreateWishListResponseData
  ) => {
    toast.success(product.message);
  };

  const handleFavouriteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending, onCreateWishList } = useAddRemoveFavoriteMutation({
    onSuccessCallback: handleFavouriteSuccessCallback,
    onErrorCallback: handleFavouriteErrorCallback,
  });

  const handleAddToCart = () => {
    if (!activeSession) {
      toast.warning("Please log in to add items to your cart.");
      router.push("/sign-in");
    } else {
      const cartItem: TCart = {
        id: product?.id as string,
        vendorId: product?.vendorId?.id as string,
        created_at: product?.created_at as string,
        updated_at: product?.updated_at as string,
        name: product?.name as string,
        description: product?.description as string,
        price: product?.price as number,
        productQuantity: product?.productQuantity as number,
        quantity: productData?.quantity as number,
        discount: product?.discount as number,
        gallery: product?.gallery || [],
        isApproved: product?.isApproved as boolean,
        status: product?.status as string,
        isFeatured: product?.isFeatured as boolean,
        stockQuantity: product?.stockQuantity as number,
        finalPrice: product?.price as number,
        rating: product?.rating as number,
        offer: (product?.offer as string) || "",
        popularTags: product?.popularTags || [],
      };

      addItem(cartItem);
      router.push("/shopping-cart");
      toast.success("Item added to cart!");
    }
  };
  useEffect(() => {
    if (product?.gallery?.length) {
      setSelectedImage(product.gallery[0]);
    }
  }, [product]);

  // if (shouldRenderFallback) {
  //   return <p className="text-center py-10">Loading or no data available...</p>;
  // }
  console.log("ttttttt",product?.category?.name)
  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Images Section */}
      <div className="flex flex-col md:flex-row-reverse justify-around items-center lg:w-1/2">
        {/* Main product image */}
        <div className="h-[20rem] ">
          {selectedImage && (
            <Image
              src={selectedImage}
              alt={product?.name || ""}
              width={500}
              height={400}
              className="w-full h-full max-w-md object-contain "
            />
          )}
        </div>

        {/* Thumbnail images */}
        <div className="flex flex-row md:flex-col justify-center gap-2 mt-4">
          <div className="flex justify-center items-center">
            <IoIosArrowUp
              color="gray"
              className="w-5 h-5 2xl:w-[3vw] 2xl:h-[2vw]"
            />
          </div>

          {product?.gallery?.map((img, index) => (
            <div key={index} className="h-16 w-full 2xl:h-[4vw]">
              <Image
                src={img}
                alt="Thumbnail"
                width={300}
                height={150}
                className={`w-full h-full border object-contain ${
                  selectedImage === img ? "border-green-500" : "border-gray-300"
                } cursor-pointer`}
                onClick={() => setSelectedImage(img)}
              />
            </div>
          ))}

          <div className="flex justify-center items-center">
            <IoIosArrowDown
              color="gray"
              className="w-5 h-5 2xl:w-[3vw] 2xl:h-[2vw]"
            />
          </div>
        </div>
      </div>

      {/* Product Info Section */}
      <div className="lg:w-1/2 space-y-4">
        {/* Product Name and Stock Status */}
        <div className="flex items-center gap-4">
          <h1 className="text-[1.2rem] 2xl:text-[1.8vw] font-bold">
            {product?.name}
          </h1>
          <p className="text-green-600 bg-green-100 rounded-md p-1 text-[1.2rem] 2xl:text-[1vw]">
            {productData?.status}
          </p>
        </div>
        {/* Rating and SKU */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex justify-center items-center">
            <div className=" mb-1">
              <Rating rating={productData?.rating || 1} />
            </div>
            <p className="px-4 text-priceColor text-[1rem] 2xl:text-[1.2vw]">
              {productData?.review} <span className="pl-2">Review</span>
            </p>
          </div>
          <p className="text-priceColor text-[1rem] 2xl:text-[1.2vw]">
            SKU:{productData?.sku}
          </p>
        </div>

        {/* Pricing Section */}
        <div className="flex items-center gap-2">
          <span className="line-through text-priceColor text-[1rem] 2xl:text-[1.2vw]">
            AED{productData?.oldPrice?.toFixed(2) ?? "0.00"}
          </span>
          <span className="font-semibold text-purple-500 text-[1rem] 2xl:text-[1.2vw]">
            AED{product?.price?.toFixed(2) ?? "0.00"}
          </span>
          <span className="text-red-500 text-[1rem] 2xl:text-[1vw] bg-red-50 px-2 py-1 rounded-xl">
            {product?.discount ?? "0"}% OFF
          </span>
        </div>

        {/* Brand Info */}
        <div className="flex  gap-6  justify-start flex-col md:flex-row ">
          <div className="flex items-center gap-2">
            <span className="text-[1rem] 2xl:text-[1.2vw]">Brand:</span>
            <Image
              src={productImageData.brand.logo}
              alt={""}
              width={100}
              height={100}
            />
          </div>
          {/* Share Icons */}
          <div className="flex items-center gap-2">
            <span className="text-[1rem] 2xl:text-[1.2vw]">Share item:</span>
            {Icons.map((icon, index) => {
              const IconComponent = icon.component;
              return (
                <div
                  key={index}
                  className="p-[0.7rem] rounded-full bg-teal-500"
                >
                  <IconComponent {...icon.props} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Product Description */}
        <p className="text-priceColor text-[1rem] 2xl:text-[1.2vw]">
          {product?.description}
        </p>

        {/* Quantity and Buttons */}
        <div className="flex md:flex-row flex-col justify-start items-center gap-5">
          {/* Quantity Selector */}
          <div className="flex items-center gap-2 border-2 border-gray-300 rounded-full p-[0.5rem] 2xl:p-[0.8vw]">
            <div
              onClick={() => updateQuantity(-1)}
              aria-label="Decrease"
              className="border-2 border-gray-300 bg-gray-300 rounded-full cursor-pointer "
            >
              <AiOutlineMinus className="text-2xl w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw]   bg-gray-300 rounded-full" />
            </div>
            <div className="text-[1rem] 2xl:text-[1.2vw] px-1 2xl:px-[1vw]">
              {subtotal}
            </div>
            <div
              onClick={() => updateQuantity(1)}
              aria-label="Increase "
              className=" border-2 border-gray-300 bg-gray-300 rounded-full cursor-pointer"
            >
              <AiOutlinePlus className="text-2xl  w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw] " />
            </div>
          </div>

          {/* Add to Cart Button */}

          <div className="flex flex-row justify-center items-center space-x-2">
            <Button
              customeclass=""
              variant="teal"
              title={
                product?.stockQuantity === 0 ? "Out of Stock" : "Add to Cart"
              }
              disabled={product?.stockQuantity === 0}
              widthClass=" md:w-[18rem] 2xl:w-[25vw]"
              onClick={handleAddToCart}
              leftIcon={
                <RiShoppingBag3Fill
                  fill="#ffff"
                  className="w-[2rem] h-[2rem] 2xl:w-[2vw] 2xl:h-[2vw]"
                />
              }
            />

            {/* Wishlist Button */}
            <button
              onClick={toggleFavorite}
              className="bg-[#e4f7f7] cursor-pointer rounded-full p-[0.8rem] 2xl:p-[1vw]"
              disabled={isPending}
              color={isFavorite ? "red" : "1dc4c4"}
            >
              <HeartIcon
                fill="#1dc4c4"
                customSize={`text-2xl w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw] `}
              />
            </button>
          </div>
        </div>

        {/* Categories and Tags */}
        <p className="text-[1rem] 2xl:text-[1.2vw]">
          Category:
          <span className="text-priceColor text-[1rem] 2xl:text-[1.2vw]">
            {product?.category?.name ?? "N/A"}
          </span>
        </p>
        <p className="text-[1rem] 2xl:text-[1.2vw]">
          Tags:
          <span className="text-priceColor text-[1rem] 2xl:text-[1.2vw]">
            {productData?.tags?.join(", ") ?? "N/A"}  
          </span>
        </p>
      </div>
    </div>
  );
}
