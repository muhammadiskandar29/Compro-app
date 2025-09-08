import ContactBlue from "../../components/ContactBlue";
import Layout from "../../components/Layouts";
import Whatsapp from "../../components/Whatsapp";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useState, useEffect } from "react";
import axios from "axios";
import "public/i18n.js";
import { useTranslation } from "react-i18next";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function contact_us() {
  const settings = {
    dots: false,
    infinite: true,
   slidesToScroll: 1,
    autoplay: true,
    speed: 5000,
    autoplaySpeed: 0,
    cssEase: "linear",
    swipeToSlide:false,
    pauseOnHover:false,
    arrows:false,
    accessibility:false, 
    responsive: [
        {
          breakpoint: 768, // Adjust breakpoint as needed
          settings: {
            slidesToShow: 2
          }
        },
        {
          breakpoint: 992, // Adjust breakpoint as needed
          settings: {
            slidesToShow: 4
          }
        },
        {
          breakpoint: 4000, // Adjust breakpoint as needed
          settings: {
            slidesToShow: 5
          }
        }
      ]
  };
  
  const { t } = useTranslation();
  const [client, setClient] = useState(null);
  const clientURL = "https://api.hugearns.com/v1/client?";
  useEffect(() => {
    axios.get(clientURL).then((response) => {
      setClient(response.data);
    });
  }, []);

  if (!client) return null;

  return (
    <Layout>
      <Whatsapp />
      <div className="bg-navy">
        <div className="bg-black">
          <div>
            <figure className="w-full flex flex-col relative ">
              <img src="./assets/img/contact/header.jpg" className="" />
              <span className="absolute top-2 ml-2 rounded-3xl mt-6 w-auto px-4 bg-white/20 hidden md:hidden lg:block">
                <div className="text-black uppercase text-xl md:text-4xl md:mt-4 font-extrabold ">
                  {t("kontak1")}
                </div>
                <p className="md:p-2"></p>
                <div className="text-black font-semibold text-l hidden md:block">
                  {t("kontak2")} <p></p>
                  {t("kontak3")} <p></p>
                  {t("kontak3b")}
                </div>
                <button className="text-xs mb-4 bg-transparent hover:bg-black text-black font-semibold hover:text-white py-1 px-2 border border-black hover:border-transparent rounded-full hidden md:block mt-2 ">
                <a href="https://api.whatsapp.com/send/?phone=6281292316996&text&type=phone_number&app_absent=0">
                    
                  {t("kontak4")}
                  </a>
                </button>
              </span>
{/* Medium Screen Size */}
              <span className="absolute bottom-2 left-0 right-0 w-full px-4 bg-white/20 hidden md:block lg:hidden ">
                <div className="text-black uppercase text-l mt-1 font-extrabold text-shadow-white">
                  {t("kontak1")}
                </div>
                <p className="md:p-0"></p>
                <div className="text-black font-semibold text-xs text-shadow-white md:block">
                  {t("kontak2")} <p></p>
                  {t("kontak3")} <p></p>
                  {t("kontak3b")}
                </div>
            </span>
{/* Small Screen Size */}
<span className="absolute bottom-2 left-0 right-0 w-full px-4 bg-white/20 sm:block md:hidden lg:hidden">
                <div className="text-black uppercase text-xs font-extrabold text-shadow-white">
                  {t("kontak1")}
                </div>
                <p className="md:p-2"></p>
                <div className="text-black font-semibold text-xxxs text-shadow-white md:block">
                  {t("kontak2")} <p></p>
                  {t("kontak3")} {" "} {t("kontak3b")}
                </div>
            </span>


            </figure>
          </div>
        </div>
        <div className="flex flex-col gap-8 md:gap-16 mt-12 ">
          <div className="relative w-11/12">
            <div className="absolute box-border h-8 bg-yellow-300 w-11/12 rounded-tr-full rounded-br-full md:w-[40%] -top-4">
              <div className="w-full h-full flex items-center">
                <p className="text-black text-base font-bold ml-8 md:text-xl">
                  {t("kontak5")}
                </p>
              </div>
            </div>
          </div>
          
          <div className="slider-container max-w-full">
        <Slider {...settings}>
          {client.data.map((item) => (
            <div key={item.id}>
              <img
                src={"https://api.hugearns.com/v1/file/" + item.cover}
                style={{ maxHeight: "90px", width: "auto", padding: "20px" }}
              />
            </div>
          ))}
        </Slider>
      </div>



        </div>

        <div className="flex flex-col  py-8 md:flex-row px-8">
          <div className="basis-1/2">
            <div className="relative">
              <img src="./assets/img/contact/maps.png" className="p-1 md:p-2" />
            
            </div>
          </div>
          <div className="basis-1/2 rounded-lg flex justify-center">
          <video
          width="100%"  // Adjust width as needed
          height="315"  // Adjust height as needed
          autoPlay
          loop
          muted={false}
          controls  // Add controls for playback
        >
          <source src="https://res.cloudinary.com/dxdxsdvid/video/upload/v1737361335/MVC_Lowers_Version_zzjd3h.mp4" type="video/mp4" />
          
        </video>
          </div>
        </div>
      </div>
      <ContactBlue />
    </Layout>
  );
}
