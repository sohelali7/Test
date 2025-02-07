import { paragraphs } from "@/constants/description";
import { list } from "@/constants/description";

// Final paragraph after the list
const finalParagraph = `Cras et diam maximus, accumsan sapien et, sollicitudin velit. Nulla blandit eros non turpis lobortis iaculis at ut massa.`;

export function Description() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      {/* Container with responsive max-width */}
      <div className="w-full max-w-3xl 2xl:max-w-6xl px-4 py-8">
        {/* Render paragraphs */}
        {paragraphs.map((text, index) => (
          <p key={index} className="mb-4 text-gray-700 leading-relaxed">
            {text}
          </p>
        ))}

        {/* Unordered list */}
        <ul className="list-disc list-inside mb-4 text-gray-700 leading-relaxed">
          {list.map((point, index) => (
            <li key={index} className="mb-2">
              {point}
            </li>
          ))}
        </ul>

        {/* Final paragraph */}
        <p className="text-gray-700 leading-relaxed">{finalParagraph}</p>
      </div>
    </main>
  );
}
