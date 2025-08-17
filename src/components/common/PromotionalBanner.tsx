import { useState } from "react";
import { X } from "lucide-react";

export const PromotionalBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-black text-white py-2 px-4 text-sm relative">
      <div className="container flex items-center justify-center text-center">
        <span className="flex items-center gap-2">
          🌿 Summer Skin Event – Free shipping on orders over ₹999
        </span>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute right-4 p-1 hover:bg-gray-800 rounded transition-colors"
          aria-label="Dismiss banner"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default PromotionalBanner;
