import React, { useState } from 'react';

const PopupBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  const closeBanner = () => {
    setIsVisible(false);
  };

  const handleOutsideClick = (event) => {
    if (event.target.classList.contains('overlay')) {
      closeBanner();
    }
  };

  return (
    isVisible && (
      <div
        className="fixed top-0 left-0 right-0 bottom-0 flex items-center justify-center z-50 bg-black bg-opacity-50 overlay"
        onClick={handleOutsideClick}
      >
        <div className="relative max-w-md w-full">
          <button
            className="absolute top-0.5 right-2 text-white font-bold z-10"
            onClick={closeBanner}
          >
            &times; {}
          </button>
          <a href="https://wa.me/6281292316996" target="_blank" rel="noopener noreferrer">
            <img
              src="https://res.cloudinary.com/dxdxsdvid/image/upload/Banner_Website_2025_Mei_h1r7to.jpg"
              alt="HUGeARNS"
              className="cursor-pointer"
            />
          </a>
        </div>
      </div>
    )
  );
};

export default PopupBanner;
