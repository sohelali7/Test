import { HeadingTitle } from "@/components";
import {
  BrandsLogoView,
  ChooseUs,
  FoodStore,
  ServiceProvide,
  Testimonials,
} from "./about-components";

/**
 * AboutUsView component renders the About Us page,
 * including the FoodStore and ServiceProvide sections.
 *
 * @returns JSX.Element representing the About Us page layout.
 */
export function AboutUsView(): JSX.Element {
  return (
    <div>
      <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
        {/* Page Title Section */}
        <div className="flex justify-center items-center">
          <HeadingTitle
            title="Cart -"
            subtitle="My Shopping Cart"
            products={false}
          />
        </div>

        {/* Sections */}
        <FoodStore />
      </div>
      <ServiceProvide />
      <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
        <ChooseUs />
      </div>
      <div>
        <Testimonials />
      </div>
      <div className="px-4 md:px-10 xl:px-[6vw] py-2 lg:py-[2vw]">
        <BrandsLogoView />
      </div>
    </div>
  );
}
