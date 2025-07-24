// import { paragraphs } from "@/constants/description";
// import { list } from "@/constants/description";
// import { RightCircleIcon } from "@/features/icons";
import { IProductDetails } from "@/services";

// Final paragraph after the list
// const finalParagraph = `Cras et diam maximus, accumsan sapien et, sollicitudin velit. Nulla blandit eros non turpis lobortis iaculis at ut massa.`;


interface IProductCardProps {
  product: IProductDetails;
}
export function Description({ product }: IProductCardProps) {
  console.log(product);
  return (
    <main className="flex flex-col items-center justify-center bg-gray-50">
      {/* Container with responsive max-width */}
      <div className="w-full px-4 py-8">
        {/* Render paragraphs */}
        {/* {paragraphs.map((text, index) => ( */}
        <p
          // key={index}
          className="text-[1rem] 2xl:text-[1.2vw] text-priceColor leading-relaxed"
        >
          {product?.description}
        </p>
        {/* ))} */}

        {/* Unordered list */}
        {/* <ul className="list-none mb-4 text-priceColor leading-relaxed">
          {list.map((point, index) => (
            <li
              key={index}
              className="mb-2 flex items-center gap-2 text-[1rem] 2xl:text-[1.2vw]"
            >
              <RightCircleIcon customSize=" w-[2rem] h-[2rem] 2xl:w-[3vw] 2xl:h-[2vw]" />
              {point}
            </li>
          ))}
        </ul> */}

        {/* Final paragraph */}
        {/* <p className="text-[1rem] 2xl:text-[1.2vw] text-priceColor leading-relaxed">
          {finalParagraph}
        </p> */}
      </div>
    </main>
  );
}
