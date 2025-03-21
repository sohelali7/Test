import Image from 'next/image';
import { Plumbing } from '@/constants';

/**
 * `PlumbingIssues` Component
 *
 * This component renders a grid displaying a list of services.
 * Each service includes:
 * - Title
 * - Image
 * - Description (as a list)
 *
 * @returns {JSX.Element} The rendered PlumbingIssues component.
 */
export function PlumbingIssues(): JSX.Element {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-[#FAF5FC]">
      {Plumbing.map((items, index) => (
        <div
          key={index}
          className="w-full md:w-[646px] h-auto bg-[#FAF5FC] border border-[#AF5AD0] rounded-[10px] p-4 flex gap-4"
        >
          {/* Service Image */}
          <Image 
            src={items.image} 
            alt={items.title} 
            className="w-[200px] h-[200px] rounded-[10px] object-cover"
          />

          {/* Service Details */}
          <div>
            <h2 className="text-lg font-bold mb-2">{items.title}</h2>
            <ul className="list-disc pl-4 space-y-1">
              {items.description.map((item, idx) => (
                <li key={idx} className="text-sm text-gray-700">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
