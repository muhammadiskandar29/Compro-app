import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function AutoPlay() {
  const settings = {
    dots: false,
    infinite: true,
   slidesToScroll: 1,
    autoplay: true,
    speed: 5000,
    autoplaySpeed: 0,
    pauseOnHover: true,
    cssEase: "linear",
    swipeToSlide:true,
    responsive: [
        {
          breakpoint: 768, // Adjust breakpoint as needed
          settings: {
            slidesToShow: 1
          }
        },
        {
          breakpoint: 992, // Adjust breakpoint as needed
          settings: {
            slidesToShow: 2
          }
        },
        {
          breakpoint: 4000, // Adjust breakpoint as needed
          settings: {
            slidesToShow: 3
          }
        }
      ]
  };
  return (
    <div className="p-2 mx-4 relative">
      {client.data.map((item) => (
             
                
      <Slider {...settings}>
        <div className="flex bg-white justify-center items-center border-4 place-content-center border-yellow-300 rounded-2xl p-1 mt-2 text-center font-semibold text-white md:m-2">
                  <img
                    className="object-cover md:max-h-44 max-w-44"
                    src={"https://api.hugearns.com/v1/file/" + item.cover}
                    alt=""
                  />
                </div>
      </Slider>
      ))}
    </div>
  );
}

export default AutoPlay;
