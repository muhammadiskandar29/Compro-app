import React from "react";
import "public/i18n.js";
import { useTranslation } from "react-i18next";


export default function Cards(params) {
  const { t } = useTranslation();

  return (
    <div className=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 md:w-11/12">
    
      <div className="p-4 flex text-left">
        <text className="p-4 mb-2 text-xs text-gray-700 dark:text-gray-400 sm:block md:block lg:hidden">
        {t("aboutuscard1")} <b>HUGeARNS</b> {t("aboutuscard2")} <p className="pt-2"></p>
        {t("aboutuscard3")}
        </text>
      </div>
      <div className="p-0 flex text-left">
        <text className="p-4 mb-2 text-xs text-gray-700 dark:text-gray-400 hidden lg:block">
        {t("aboutuscard1")} <b>HUGeARNS</b> {t("aboutuscard2")}  <p className="pt-2"></p>
        {t("aboutuscard3")} </text>
        <text className="p-4 mb-2 text-xs font-bold text-gray-700 dark:text-gray-400 hidden lg:block">
        {t("aboutuscard4")}
        </text>
        
      </div>
      <div className="px-4 flex text-left">
      <text className="px-4 pb-4 -mt-8 mb-2 text-xs font-bold text-gray-700 dark:text-gray-400 sm:block md:block lg:hidden">
      {t("aboutuscard4")}
        </text>
        </div>
      <div></div>
      <div></div>
    </div>
  );
}
