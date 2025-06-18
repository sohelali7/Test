"use client";

// Props interface for the PriceRangeSidebar component
interface PriceRangeSidebarProps {
  minPrice: number; // Current minimum price selected
  maxPrice: number; // Current maximum price selected
  setMinPrice: (value: number) => void; // Setter function to update min price
  setMaxPrice: (value: number) => void; // Setter function to update max price
}

export function PriceRangeSidebar({
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
}: PriceRangeSidebarProps) {
  const min = 50; // Absolute minimum price allowed
  const max = 1500; // Absolute maximum price allowed

  // Handler for minimum price slider change
  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (value < min || value > max) return;

    // Only allow minPrice to be less than maxPrice - 10 to maintain gap
    if (value <= maxPrice - 10) {
      setMinPrice(value);
    }
  };

  // Handler for maximum price slider change
  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (value < min || value > max) return;

    // Only allow maxPrice to be greater than minPrice + 10 to maintain gap
    if (value >= minPrice + 10) {
      setMaxPrice(value);
    }
  };

  // Calculate left position and width of the colored fill bar between min and max prices
  const left = ((minPrice - min) / (max - min)) * 100;
  const width = ((maxPrice - minPrice) / (max - min)) * 100;

  return (
    <div>
      <style jsx global>{`
        .range-slider {
          position: relative;
          width: 100%;
          height: 6px;
          background-color: #e5e7eb;
          border-radius: 3px;
          margin: 20px 0;
        }
        .range-fill {
          position: absolute;
          height: 100%;
          background-color: #9333ea;
          border-radius: 3px;
        }
        .range-input {
          position: absolute;
          width: 100%;
          height: 6px;
          background: none;
          pointer-events: none;
          -webkit-appearance: none;
          -moz-appearance: none;
        }
        .range-input::-webkit-slider-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          border: 3px solid white;
          background-color: #9333ea;
          pointer-events: all;
          -webkit-appearance: none;
          cursor: pointer;
        }
        .range-input::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          border: 3px solid white;
          background-color: #9333ea;
          pointer-events: all;
          -moz-appearance: none;
          cursor: pointer;
        }
        .range-input::-webkit-slider-track {
          background: none;
        }
        .range-input::-moz-range-track {
          background: none;
        }
        .range-input:focus {
          outline: none;
        }
      `}</style>

      <div className="w-full bg-gray-300 h-[1px] my-4"></div>

      <h3 className="mb-2 font-bold text-[1rem] 2xl:text-[1vw]">Price</h3>

      <div className="w-full mt-4">
        <div className="range-slider">
          <div
            className="range-fill"
            style={{ left: `${left}%`, width: `${width}%` }}
          />
          <input
            type="range"
            min={min}
            max={max}
            step={10}
            value={minPrice}
            onChange={handleMinChange}
            className="range-input"
            style={{ zIndex: minPrice > max / 2 ? 2 : 1 }}
          />
          <input
            type="range"
            min={min}
            max={max}
            step={10}
            value={maxPrice}
            onChange={handleMaxChange}
            className="range-input"
            style={{ zIndex: maxPrice < max / 2 ? 2 : 1 }}
          />
        </div>

        <p className="text-[0.9rem] 2xl:text-[1vw] font-medium text-black mt-4">
          <span className="text-gray-500 text-[1rem] 2xl:text-[1vw]">
            Price:
          </span>{" "}
          ₹{minPrice} — ₹{maxPrice}
        </p>
      </div>
    </div>
  );
}
