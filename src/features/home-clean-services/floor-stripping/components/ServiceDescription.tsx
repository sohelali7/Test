import { lists, paragraph } from "@/constants";
import { RightCircleIcon } from "@/features/icons";

export function ServiceDescription() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      {/* Container with responsive max-width */}
      <div className="w-full px-4 py-8">
        {/* Render paragraphs */}
        {paragraph.map((text, index) => (
          <p
            key={index}
            className="2xl:mb-4 text-[1rem] 2xl:text-[1.2vw] text-priceColor leading-relaxed"
          >
            {text}
          </p>
        ))}

        {/* Unordered list */}
        <ul className="list-none mb-4 text-priceColor leading-relaxed">
          {lists.map((point, index) => (
            <li
              key={index}
              className="mb-2 flex items-center gap-2 text-[1rem] 2xl:text-[1.2vw]"
            >
              <RightCircleIcon width={18} height={18} />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
