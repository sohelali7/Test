"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { productImageData } from "@/constants/product-details-hero";
import { Icons } from "@/constants/product-details-hero";
import { Button, Rating } from "@/components";
import { RiShoppingBag3Fill } from "react-icons/ri";
import { AiFillHeart, AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import {
  ICreateWishListPayload,
  ICreateWishListResponse,
  IProductDetails,
  TCart,
  // TClothingProduct,
  useAddRemoveFavoriteMutation,
  useAuthStore,
  useCartStore,
  // useProductDetailsQuery,
} from "@/services";
import { useRouter } from "next/navigation";
import { IApiError } from "@/utils";
import { toast } from "react-toastify";

interface IProductCardProps {
  product: IProductDetails;
}

export function ProductDetailsHero({ product }: IProductCardProps) {
  const router = useRouter();
  const { addItem, items, removeItem, updateItemQuantity } = useCartStore();
  const { activeSession } = useAuthStore();

  const [activeIcon, setActiveIcon] = useState<string | null>(null);

  const hasProductInCart = items?.length
    ? items.find((item) => item?.id === product?.id)
    : undefined;

  const [selectedImage, setSelectedImage] = useState(product?.gallery[0] || "");

  // State to manage product details including quantity
  const [isFavorite, setIsFavorite] = useState(product?.isFavorite ?? false);

  // Calculate subtotal price
  // const subtotal: number = productData?.price || 1 * productData.quantity;

  const handleIncrement = () => {
    const productId = product.id;
    if (hasProductInCart) {
      if (hasProductInCart.productQuantity < 10) {
        const newQuantity = hasProductInCart.productQuantity + 1;
        updateItemQuantity(productId, newQuantity);
      } else {
        toast.warning("Max add 10 product!");
      }
    } else {
      handleAddToCart();
    }
  };

  const handleDecrement = () => {
    const productId = product.id;
    if (hasProductInCart) {
      if (hasProductInCart?.productQuantity > 1) {
        const newQuantity = hasProductInCart?.productQuantity - 1;
        updateItemQuantity(productId, newQuantity);
      } else if (hasProductInCart?.productQuantity === 1) {
        removeItem(productId);
      }
    }
  };

  const toggleFavorite = async () => {
    if (!activeSession?.user) {
      toast.warning("Please log in to add items to your cart.");
      router.push("/sign-in/user");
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

  const handleFavouriteSuccessCallback = (data: ICreateWishListResponse) => {
    toast.success(data?.message);
  };

  const handleFavouriteErrorCallback = (error: IApiError) => {
    toast.error(error.message);
  };

  const { isPending, onCreateWishList } = useAddRemoveFavoriteMutation({
    onSuccessCallback: handleFavouriteSuccessCallback,
    onErrorCallback: handleFavouriteErrorCallback,
  });

  const handleNavigateToCart = () => {
    if (hasProductInCart) {
      toast.success("Item added to cart!");
      setTimeout(() => {
        router.push("/shopping-cart");
      }, 200);
    } else {
      handleAddToCart();
    }
  };

  const handleAddToCart = () => {
    if (!activeSession) {
      toast.warning("Please log in to add items to your cart.");
      router.push("/sign-in/user");
    } else if (!hasProductInCart) {
      const cartItem: TCart = {
        id: product?.id as string,
        vendorId: product?.vendorId?.id as string,
        created_at: product?.created_at as string,
        updated_at: product?.updated_at as string,
        name: product?.name as string,
        description: product?.description as string,
        price: product?.price as number,
        productQuantity: 1,
        quantity: product?.quantity as number,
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
    } else {
      router.push("/shopping-cart");
      toast.success("Item added to cart!");
    }
  };

  useEffect(() => {
    if (product?.gallery?.length) {
      setSelectedImage(product.gallery[0]);
    }
  }, [product]);

  const currentUrl = typeof window !== "undefined" ? window.location.href : "";

  const handleClick = (name: string) => {
    setActiveIcon(name);
    handleShare(name);
  };
  const handleShare = (platform: string) => {
    let shareUrl = "";

    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          currentUrl
        )}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
          currentUrl
        )}&text=${encodeURIComponent("Check this out!")}`;
        break;
      case "instagram":
        navigator.clipboard.writeText(currentUrl);
        alert("Link copied! Share it on Instagram manually.");
        break;
      case "pinterest":
        shareUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
          currentUrl
        )}`;
        break;
      default:
        break;
    }

    if (shareUrl) {
      window.open(shareUrl, "_blank", "noopener,noreferrer");
    }
  };

  // if (shouldRenderFallback) {
  //   return <p className="text-center py-10">Loading or no data available...</p>;
  // }

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Images Section */}
      <div className="flex flex-col md:flex-row-reverse justify-around items-center lg:w-1/2">
        {/* Main product image */}
        <div className=" w-[20rem] h-[20rem] 2xl:w-[20vw] 2xl:h-[20vw] [ -webkit-tap-highlight-color:transparent ]">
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
          <div className="flex justify-center items-center cursor-pointer ">
            <IoIosArrowUp
              color="gray"
              className="w-5 h-5 2xl:w-[3vw] 2xl:h-[2vw]"
            />
          </div>

          {product?.gallery?.map((img, index) => (
            <div
              key={index}
              className="h-16 w-full 2xl:h-[4vw] [ -webkit-tap-highlight-color:transparent ]"
            >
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

          <div className="flex justify-center items-center cursor-pointer ">
            <IoIosArrowDown
              color="gray"
              className="w-5 h-5 2xl:w-[3vw] 2xl:h-[2vw]"
            />
          </div>
        </div>
      </div>

      {/* Product Info Section */}
      <div className="lg:w-1/2 space-y-4 ">
        {/* Product Name and Stock Status */}
        <div className="flex items-center gap-4">
          <h1 className="text-[1.2rem] 2xl:text-[1.8vw] font-bold [ -webkit-tap-highlight-color:transparent ]">
            {product?.name}
          </h1>
          <p className="text-green-600 bg-green-100 rounded-md p-1 text-[1.2rem] 2xl:text-[1vw]">
            {product?.status}
          </p>
        </div>
        {/* Rating and SKU */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex justify-center items-center">
            <div className=" mb-1">
              <Rating rating={product?.rating || 1} />
            </div>
            <p className="px-4 text-priceColor text-[1rem] 2xl:text-[1.2vw]">
              {product?.review} <span className="pl-2">Review</span>
            </p>
          </div>
          <p className="text-priceColor text-[1rem] 2xl:text-[1.2vw]">
            SKU: {product?.sku}
          </p>
        </div>

        {/* Pricing Section */}
        <div className="flex items-center gap-2">
          <span className="font-semibold text-purple-500 text-[1rem] 2xl:text-[1.2vw]">
            AED {Number(product?.price || 0).toFixed(2)}
          </span>
          <span className="line-through text-priceColor text-[1rem] 2xl:text-[1.2vw]">
            AED {Number(product?.finalPrice || 0).toFixed(2)}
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

              // agar icon active hai to fill white use karega
              const iconProps = {
                ...icon.props,
                fill:
                  activeIcon === icon.name
                    ? "white"
                    : icon.props.fill || "black",
              };

              return (
                <div
                  key={index}
                  className="p-[0.7rem] rounded-full bg-teal-500 cursor-pointer"
                  onClick={() => handleClick(icon.name)}
                >
                  <IconComponent {...iconProps} />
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
          <div className="flex justify-center p-2 items-center gap-2 border border-lightGray rounded-full">
            <div
              className="inline-flex justify-center items-center cursor-pointer  bg-slate-300 gap-x-2 2xl:p-[0.5vw] p-[0.5rem] rounded-full text-gray-800 shadow-sm hover:bg-gray-50"
              onClick={handleDecrement}
              aria-label="Decrease"
            >
              <AiOutlineMinus className="w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
            </div>
            <div className="w-4 text-[1.2rem] 2xl:text-[1.5vw] px-[0.3rem] 2xl:px-[0.5vw]">
              {hasProductInCart?.productQuantity || 1}
            </div>
            <div
              className="inline-flex justify-center cursor-pointer items-center bg-slate-300 gap-x-2 2xl:p-[0.5vw] p-[0.5rem] rounded-full text-gray-800 shadow-sm hover:bg-gray-50"
              onClick={handleIncrement}
              aria-label="Increase"
            >
              <AiOutlinePlus className="w-[1.3rem] h-[1.3rem] 2xl:w-[1.5vw] 2xl:h-[1.5vw]" />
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
              onClick={handleNavigateToCart}
              leftIcon={
                <RiShoppingBag3Fill
                  fill="#ffff"
                  className="w-[2rem] h-[2rem] 2xl:w-[2vw] 2xl:h-[2vw]"
                />
              }
            />

            {/* Wishlist Button */}
            <Button
              customeclass="bg-[#e4f7f7] cursor-pointer rounded-full p-[0.8rem] 2xl:p-[1vw]"
              onClick={toggleFavorite}
              disabled={isPending}
              color={isFavorite ? "bg-red-600" : "#1dc4c4"}
              leftIcon={
                <AiFillHeart
                  // fill={isFavorite ? "#dc2626" : "skyBlue"}
                  className={`text-2xl w-[1.5rem] h-[1.5rem] 2xl:w-[2vw] 2xl:h-[2vw] ${
                    isFavorite ? "text-sky-400" : "text-[#dc2626]"
                  }`}
                />
              }
            />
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
            {product?.tags?.join(", ") ?? "N/A"}
          </span>
        </p>
      </div>
    </div>
  );
}
