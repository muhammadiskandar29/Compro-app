import React from "react";
import Head from "next/head";
import { Swiper, SwiperSlide } from "swiper/react";
import Contact from "../components/Contact";
import Layout from "../components/Layouts";
import Whatsapp from "../components/Whatsapp";
import PopupBanner from "../components/PopupBanner";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useState, useEffect } from "react";
import axios from "axios";
import { FreeMode, Navigation, Pagination } from "swiper/modules";
import "public/i18n.js";
import { useTranslation } from "react-i18next";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from 'next/link';
import '../tailwind.config'

export default function Home(params) {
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
            slidesToShow: 6
          }
        }
      ]
  };
  
  const { t } = useTranslation();
  const [post, setPost] = useState(null);
  const [client, setClient] = useState(null);
  const [news, setNews] = useState([]);

  const newsURL = "https://api.hugearns.com/v1/news";
  const clientURL = "https://api.hugearns.com/v1/client?limit=30";
  const baseURL = "https://api.hugearns.com/v1/project?limit=30";
  useEffect(() => {
    axios.get(newsURL).then((response) => {
      setNews(response.data);
    });
    axios.get(baseURL).then((response) => {
      setPost(response.data);
    });
    axios.get(clientURL).then((response) => {
      setClient(response.data);
    });
  }, []);
  if (!news) return null;
  if (!post) return null;
  if (!client) return null;
  

  return (
    <Layout title="HUGeARNS">
      <Head>
        <meta name="description" content=" Providing ongoing support and guidance to ensure brand evolution and growth." />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Whatsapp />
      <PopupBanner /> {}
      <section className="relative -mt-5">


      {/* H1 and H2 for SEO */}
      <h1 className="sr-only">HUGeARNS - Eco-Friendly Products, Sustainable Living, Corporate Merchandise</h1>
      <h2 className="sr-only">Eco-Friendly, Branding, Marketing, Consulting, Sales, Promotion, Advertising, Distribution</h2>


        <video
          className=" w-screen "
          autoPlay
          muted={true}
          loop
         
        >
          <source src="https://res.cloudinary.com/dhyxubghz/video/upload/v1731421600/hugearns/n4ol632rcsi84spzfln8.mp4" type="video/mp4" />
        </video>

         {/* Large Screen Size */}
        <span className="absolute top-2 ml-2 rounded-3xl mt-6 w-1/2 px-4 bg-white/20 hidden md:hidden lg:block">
          <text className="text-white uppercase drop-shadow-lg text-4xl mt-4 font-extrabold ">
            {t("index1")}
          </text>
          <p className="md:p-2"></p>
          <div className="text-white font-semibold text-l lg:block mt-2">
            {t("index2")}
          </div>
          <button 
  className="hidden md:flex text-xs mb-4 bg-black/40 hover:bg-black text-white font-semibold hover:text-white py-1 px-2 border border-white hover:border-transparent rounded-lg mt-4"
  onClick={() => window.location.href = "https://hugearns.com/work"}
>  {t("index3")}
  <svg
    className="flex"
    width="28"
    height="28"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clipPath="url(#clip0_414_395)">
      <path d="M48 0H0V48H48V0Z" fill="white" fillOpacity="0.01" />
      <path
        d="M12 12L24 24L12 36"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 12L36 24L24 36"
        stroke="white"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_414_395">
        <rect width="48" height="48" fill="white" />
      </clipPath>
    </defs>
  </svg>
</button>
</span>

{/* Medium Screen Size */}
<span className="absolute top-2 ml-2 rounded-3xl mt-8 w-2/3 px-4 bg-white/20 hidden md:block lg:hidden">
          <div className="text-white uppercase text-xl mt-4 font-extrabold ">
            {t("index1")}
          </div>
          <p className="md:p-2"></p>
          <div className="text-white font-semibold text-l md:block mt-2 mb-2">
            {t("index2")}
          </div>
        </span>

       {/* Small Screen Size */}
<span className="absolute top-0 ml-2 mr-2 rounded-xl mt-6 w-2/3 px-2 bg-white/20 sm:block md:hidden lg:hidden">
<div className="text-white uppercase text-xs font-extrabold ">
            {t("index1")}
          </div>
          <p className="md:p-2"></p>
          <div className="text-white font-semibold text-xxxs mt-1 mb-1">
            {t("index2")}
            </div>
        </span>
        
        <img src="assets/svg/ATAS.svg" class="absolute w-full z-20 bottom-0 "/>

      </section>

      <section className="-mt-1 bg-navy relative ">
        <div className="flex flex-row items-center justify-center">
          <div className="pt-4 -mr-2">
            <svg
              className=""
              width="37"
              height="38"
              viewBox="0 0 37 38"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M5.5509 19.4629C5.55028 17.3952 6.0448 15.3574 6.99309 13.52C7.94137 11.6825 9.31586 10.0989 11.0016 8.90146C12.6873 7.70406 14.6352 6.92771 16.6825 6.63736C18.7297 6.34701 20.8167 6.5511 22.7689 7.23256C23.2323 7.39398 23.7408 7.3647 24.1827 7.15116C24.6245 6.93762 24.9634 6.5573 25.1248 6.09388C25.2862 5.63047 25.257 5.1219 25.0434 4.68007C24.8299 4.23824 24.4496 3.89933 23.9862 3.73791C20.5772 2.54862 16.8741 2.49962 13.4349 3.59828C9.99573 4.69693 7.00684 6.88372 4.91874 9.82905C2.83064 12.7744 1.75648 16.3186 1.85817 19.9276C1.95986 23.5366 3.23188 27.0147 5.48251 29.8378C7.73314 32.6609 10.8404 34.6759 14.336 35.5792C17.8316 36.4824 21.5261 36.225 24.8626 34.8456C28.1992 33.4663 30.997 31.0398 32.8343 27.9319C34.6716 24.8239 35.449 21.203 35.0491 17.6148C35.0224 17.3733 34.9484 17.1394 34.8313 16.9265C34.7142 16.7137 34.5563 16.5259 34.3667 16.3741C34.177 16.2222 33.9593 16.1092 33.726 16.0415C33.4926 15.9737 33.2482 15.9526 33.0067 15.9794C32.7653 16.0061 32.5314 16.0801 32.3185 16.1972C32.1056 16.3143 31.9179 16.4722 31.7661 16.6619C31.6142 16.8515 31.5012 17.0692 31.4335 17.3026C31.3657 17.5359 31.3446 17.7803 31.3714 18.0218C31.5662 19.7717 31.4022 21.5429 30.8893 23.2273C30.3764 24.9116 29.5254 26.4737 28.3883 27.818C27.2512 29.1624 25.852 30.2607 24.276 31.0459C22.7001 31.8311 20.9806 32.2867 19.2226 32.3848C17.4646 32.4829 15.7051 32.2215 14.0515 31.6166C12.398 31.0116 10.8852 30.0758 9.60557 28.8664C8.32596 27.657 7.30642 26.1993 6.60927 24.5825C5.91211 22.9656 5.55199 21.2236 5.5509 19.4629ZM32.8384 9.58761C33.1632 9.21962 33.3285 8.73768 33.298 8.24779C33.2675 7.75791 33.0436 7.30022 32.6756 6.97541C32.3076 6.6506 31.8257 6.48527 31.3358 6.51581C30.8459 6.54634 30.3882 6.77022 30.0634 7.13821L18.1586 20.6062L12.2701 15.8092C12.0818 15.6556 11.8651 15.5407 11.6324 15.4709C11.3997 15.4011 11.1555 15.3778 10.9138 15.4023C10.4257 15.452 9.97724 15.6935 9.66715 16.0737C9.51361 16.262 9.39866 16.4787 9.32885 16.7114C9.25905 16.9441 9.23577 17.1883 9.26034 17.43C9.30995 17.9181 9.55145 18.3666 9.9317 18.6767L17.2004 24.5967C17.5707 24.8979 18.0431 25.0444 18.5189 25.0055C18.9947 24.9665 19.437 24.7451 19.7534 24.3876L32.8384 9.58761Z"
                fill="#F0D90A"
              />
            </svg>
          </div>

          <div className=" text-center px-4 pt-2 text-white font-bold text-2xl">
            {t("index4")}
          </div>
        </div>
       
          
      <div className="slider-container w-full" style={{ width: 'auto' }}>
    <Slider {...settings}>
      {client.data.map((item) => (
        <div key={item.id}>
          <img
            src={"https://api.hugearns.com/v1/file/" + item.cover}
            style={{ maxHeight: "90px", width: "auto", padding: "20px" , }}
          />
        </div>
      ))}
       </Slider>
    
        </div>
      </section>

      <section className="relative z-[10]">
        <div className="bg-yellow-300">
          <div className="text-2xl font-extrabold py-8 pl-8">{t("index5")}</div>
          <div className="md:py-8 px-8 z-[10]">
            <Swiper
              modules={[Navigation, Pagination]}
              className=""
              spaceBetween={20}
              centeredSlides={true}
              pagination={true}
              navigation={true}
              loop={true} // Set loop to true for infinite looping
              slidesPerView={3}
              autoHeight
              initialSlide={1} // Set the initialSlide to the index of the second slide
              breakpoints={{
                200: {
                  slidesPerView: 1,
                },
                1000: {
                  slidesPerView: 3,
                },
              }}
            >
              {post.data.map((item, index) => (
  <SwiperSlide key={item.id}>
    {({ isActive }) => (
      <Link href={`/work/${item.id}`} passHref>
        <a className="block">
          <div
            className={`group relative transform transition-transform ${
              isActive ? "scale-100" : "scale-75"
            }`}
          >
            <img
              src={`https://api.hugearns.com/v1/file/${item.cover}`}
              alt={item.name}
              className="rounded-lg w-full h-52 object-cover"
            />
            <div className="absolute bottom-2 md:bottom-0 left-0 right-0 bg-white/35 text-black p-2 text-center">
              <p className="text-xs uppercase font-semibold">{item.title}</p>
              <p className="text-xxs" >{item.category}</p>
            </div>
          </div>
        </a>
      </Link>
    )}
  </SwiperSlide>
))}
            </Swiper>
          </div>
        </div>
      </section>

      <Contact />
    </Layout>
  );
}
