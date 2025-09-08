import React from "react";
import "public/i18n.js";
import { useTranslation } from "react-i18next";



export default function Cards(params) {
  const { t } = useTranslation();
  return (
    <div className=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 md:w-11/12">
      <div className="pt-4 flex text-left">
        <text className="p-4 mb-2 text-xs text-gray-700 dark:text-gray-400 hidden lg:block">
        <p className="text-base font-bold">PT. Berkat Berlimpah Bersatu</p> <p className="pt-2"></p>
        {t("aboutuscard5")}  <p className="pt-2"></p>
        <p className="text-xs font-bold">{t("aboutuscard6")}</p>
        </text>
      
        <img src="./assets/img/about/b3.png" className="p-8"/>
     
      </div>
      <div className="pt-4 flex text-left">
        <text className="p-4 mb-2 text-xs text-gray-700 dark:text-gray-400 sm:block md:block lg:hidden">
        <p className="text-xs font-bold">PT. Berkat Berlimpah Bersatu</p> <p className="pt-2"></p>
        {t("aboutuscard5")}  <p className="pt-2"></p>
        <p className="text-xs font-bold">{t("aboutuscard6")}</p>
        </text>
        </div>
      <div></div>
    </div>
  );
}
