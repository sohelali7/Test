"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ImageRegistry,
  infoLinks,
  paymentIcons,
  quickLinks,
  socialMedia,
} from "@/constants";
import { ArrowRightIcon } from "@/features";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { validateEmail } from "@/utils";
import React from "react";

export function Footer() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const [activeIcon, setActiveIcon] = useState<string | null>(null);
  //for get email value function
  const handleSubmit = () => {
    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email.");
      return;
    }

    setError("");
    console.log("Valid email submitted:", email);
    // Call API or further logic here
  };

  const handleNavigatePrivacy = () => {
    router.push("/privacy-policy");
  };
  const handleNavigateTerms = () => {
    router.push("/terms-conditions");
  };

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
  return (
    <footer className="bg-bgFooter text-white px-4 md:px-10 2xl:px-[6vw] py-[5vw]">
      <div className="flex flex-wrap xl:flex-nowrap justify-between gap-10">
        <div className="lg:w-[25%]">
          <div className="flex items-center space-x-2 mb-4 w-[70%] xl:w-[60%] 2xl:w-[50%]">
            <Image
              src={ImageRegistry.AsraeLogo}
              alt="Asrae Logo"
              className="w-full h-full"
            />
          </div>
          <div className="flex space-x-4">
            {socialMedia.map((social, index) => {
              const isActive = activeIcon === social.name;

              return (
                <Link
                  key={index}
                  href={social.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleClick(social.name);
                  }}
                  className="hover:bg-primary p-2 2xl:p-[0.5vw] rounded-full duration-300"
                >
                  <span>
                    {React.cloneElement(social.icon, {
                      fill: isActive ? "customLightPurple" : "white",
                    })}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 2xl:text-[1.2vw] 2xl:mb-[1vw]">
            Quick Link
          </h3>
          <ul className="space-y-4 2xl:space-y-[1vw]">
            {quickLinks.map((link, index) => (
              <li key={index} className="2xl:text-[1vw]">
                <Link href={link.href}>{link.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4 2xl:text-[1.2vw] 2xl:mb-[1vw]">
            Info
          </h3>
          <ul className="space-y-4 2xl:space-y-[1vw]">
            {infoLinks.map((link, index) => (
              <li key={index} className="2xl:text-[1vw]">
                <Link href={link.href}>{link.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Join Newsletter */}
        <div className="xl:w-[25%]">
          <h3 className="text-lg font-semibold mb-4 2xl:text-[1.2vw] 2xl:mb-[1vw]">
            Join Newsletter
          </h3>
          <p className="mb-4 2xl:mb-[1vw] 2xl:text-[1vw]">
            Subscribe to get more deals, new products, and promotions.
          </p>
          <div className="flex items-center border bg-white rounded-full overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(""); // Clear error as user types
              }}
              className="flex-grow px-4 py-2 2xl:text-[1vw] 2xl:px-[1vw] 2xl:py-[0.5vw] text-black outline-none"
            />
            <span
              onClick={handleSubmit}
              className="bg-skyBlue p-2 2xl:p-[0.5vw] m-1 2xl:m-[0.25vw] rounded-full cursor-pointer"
            >
              <ArrowRightIcon />
            </span>
          </div>
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
      </div>
      <div className="flex flex-col xl:flex-row items-center justify-between gap-6 mt-10 2xl:mt-[2.5vw] border-t border-[#6C7275] pt-4 2xl:pt-[1vw] text-center text-sm">
        <div className="w-full xl:w-[60%] flex flex-col md:flex-row justify-center xl:justify-start items-center gap-4 2xl:gap-[1vw]">
          <p className="2xl:text-[1vw]">
            Copyright &copy; 2024 Asrae. All rights reserved
          </p>
          <div className="hidden md:flex w-[1px] h-[1rem] bg-[#6C7275]"></div>
          <div className="flex justify-center space-x-4 2xl:space-x-[1vw] cursor-pointer">
            <span className="2xl:text-[1vw]" onClick={handleNavigatePrivacy}>
              Privacy Policy
            </span>
            <span className="2xl:text-[1vw]" onClick={handleNavigateTerms}>
              Terms & Conditions
            </span>
          </div>
        </div>
        <div className="w-full lg:w-[40%] flex justify-center flex-wrap lg:justify-end gap-4 2xl:gap-[1vw]">
          {paymentIcons.map((icon, index) => (
            <Image
              key={index}
              src={icon.src}
              alt={icon.alt}
              className="w-[15%] md:w-[10%] lg;w-[15%] xl:w-[10%] h-full"
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
