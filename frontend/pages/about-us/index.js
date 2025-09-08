import React from "react";
import Contact from "../../components/Contact";
import Layout from "../../components/Layouts";
import CardProfile from "../../components/CardProfile";
import CardCommitment from "../../components/CardCommitment";
import CardCompany from "../../components/CardCompany";
import CardDna from "../../components/CardDna";
import Whatsapp from "../../components/Whatsapp";
import "public/i18n.js";
import { useTranslation } from "react-i18next";


export default function About_us() {
  const { t } = useTranslation();


  return (
    <Layout>
      <Whatsapp />
      <div className="bg-yellow-300">
        <div className="bg-black">


          <div className="bg-gradient-to-r from-black to-transparent">
            <figure className="w-full flex flex-col relative">
              <img src="./assets/img/about/header.jpg" className="md:-mt-5" />

              {/* Large Screen Size */}
              <span className="absolute top-2 ml-2 rounded-3xl mt-6 px-4 bg-white/20 hidden md:hidden lg:block" style={{ width: '40%' }}>
                <div className="text-black uppercase text-3xl mt-4 font-extrabold ">
                {t("servis49")}
                </div>
                <p className="md:p-0"></p>
                
                <div className="text-black font-semibold text-l mt-2 lg:flex">
                  <span>{t("aboutus1")}</span>
                  {/*<span>{t("aboutus2")}</span>
                <span>{t("aboutus3")} </span>*/}
                </div>
               
                <button className="text-xs mb-4 bg-transparent hover:bg-black text-black font-semibold hover:text-white py-1 px-2 border border-black hover:border-transparent rounded-full hidden md:block mt-2 ">
                <a href="https://api.whatsapp.com/send/?phone=6281292316996&text&type=phone_number&app_absent=0">
                {t("servis5")}
                </a>
                </button>
              </span>

              {/* Medium   Screen Size */}
             
              <span className="absolute bottom-2 left-0 right-0 w-full px-4 bg-white/20 hidden md:block lg:hidden">
                <div className="text-black uppercase text-l mt-1 font-extrabold text-shadow-white">
                {t("servis49")}
                </div>
                <p className="md:p-0"></p>
                <p className="text-black font-semibold text-xs text-shadow-white md:block">
                <span>{t("aboutus1")}</span>
                {/*<span>{t("aboutus2")}</span>
                <span>{t("aboutus3")} </span> */}
                </p>
                </span>

              {/* Small   Screen Size */}
                          
              <span className="absolute bottom-2 left-0 right-0 w-full px-4 bg-white/20 sm:block md:hidden lg:hidden">
                <div className="text-black uppercase text-xs font-extrabold text-shadow-white">
                {t("servis49")}
                </div>
                <p className="md:p-2"></p>
                <p className="text-black font-semibold text-xxxs text-shadow-white">
                <span>{t("aboutus1")}</span>
                {/*<span>{t("aboutus2")}</span>
                <span>{t("aboutus3")} </span>  */}
                </p>
                
              </span>

            </figure>
          </div>
        </div>

        

        <div className="flex flex-col gap-16 mt-12">
          <div className="relative w-11/12">
            <div className="absolute box-border h-8 bg-blue-900 w-11/12 rounded-tr-full rounded-br-full lg:w-[60%] -top-4">
              <div className="w-full h-full flex items-center">
                <p className="text-white text-xs font-medium ml-8 md:text-xl">
                {t("servis50")}
                </p>
              </div>
            </div>
            <CardProfile />
          </div>
<div>
      
    </div>
          <div className="self-end w-11/12 flex flex-col items-end relative">
            <div className="absolute box-border h-8 bg-blue-900 w-11/12 rounded-tl-full rounded-bl-full lg:w-[60%] -top-4">
              <div className="w-full h-full flex items-center px-4">
                <p className="text-white text-xs justify-right font-medium mr-4 md:text-xl ">
                {t("servis51")}
                </p>
              </div>
            </div>
            <CardCompany></CardCompany>
          </div>

          <div className="w-full flex flex-col relative text-center">
            <img src="./assets/img/about/card.png" />
            <span className="absolute w-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <p className="text-white md:text-3xl font-semibold ">
              {t("servis52")}
              </p>
            </span>
          </div>

          <div className="relative w-11/12">
            <div className="absolute box-border h-8 bg-blue-900 w-11/12 rounded-tr-full rounded-br-full lg:w-[60%] -top-4">
              <div className="w-full h-full flex items-center">
                <p className="text-white text-xs font-medium ml-8 md:text-xl">
                {t("servis53")}
                </p>
              </div>
            </div>
            <CardCommitment />
          </div>

          <div className="self-end w-11/12 flex flex-col items-end relative z-[10]">
            <div className="absolute box-border h-8 bg-blue-900 w-11/12 rounded-tl-full rounded-bl-full lg:w-[60%] -top-4">
              <div className="w-full h-full flex items-center px-4">
                <p className="text-white text-xs justify-right font-medium mr-4 md:text-xl ">
                {t("servis54")}
                </p>
              </div>
            </div>
            <CardDna></CardDna>
          </div>
        </div>
      </div>
      <Contact/>
    </Layout>
  );
}
