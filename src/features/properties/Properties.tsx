'use client';

import { service } from '@/constants';
import Image from 'next/image';

/**
 * Represents a service item with an image and label.
 */
interface Service {
  /** The image URL for the service */
  image: string;
  /** The label or name of the service */
  label: string;
}

/**
 * List of available services with their corresponding images and labels.
 */
const services: Service[] = [
  { image: '/electrical-issues.png', label: 'Electrical Issues' },
  { image: '/plumbing.png', label: 'Plumbing' },
  { image: '/air-conditioning.png', label: 'Air Conditioning' },
  { image: '/carpentry.png', label: 'Carpentry' },
  { image: '/painting.png', label: 'Painting' },
  { image: '/appliance-repair.png', label: 'Appliance Repair' },
  { image: '/renovation.png', label: 'Renovation' },
  { image: '/handyman.png', label: 'Handyman' },
];

/**
 * Renders a grid of service cards with an image and label.
 *
 * @returns {JSX.Element} The rendered Property component.
 */
export function Properties(): JSX.Element {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 p-5">
      {service.map((items, index) => (
        <div
          key={index}
          className="w-full max-w-[310px] h-[286px] rounded-[10px] bg-[#FAF5FC] border border-[#AF5AD0] flex flex-col items-center justify-center p-2 mx-auto"
        >
          {/* Service Image */}
          <div className="relative w-full h-[200px]">
            <Image
              src={items.image}
              alt={items.title}
              fill
              className="rounded-xl object-cover"
            />
          </div>
          {/* Service Label */}
          <p className="mt-2 font-medium text-[20px] text-center text-black">
            {services[0]?.label}
          </p>
        </div>
      ))}
    </div>
  );
}
