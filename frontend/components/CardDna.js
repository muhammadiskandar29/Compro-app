import React from "react";
import "public/i18n.js";
import { useTranslation } from "react-i18next";

export default function Cards(params) {
  const { t } = useTranslation();
  return (
    <div className=" bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 md:w-11/12">
      <div className="pt-4 flex text-left">
      <img src="./assets/img/about/dna.png" className="p-8"/>
        <text className="p-4 mb-2 text-xs text-gray-700 dark:text-gray-400 hidden lg:block">
        <p className="text-lg font-bold">BETTER</p> <p className="pt-2"></p>
        {t("aboutuscard7")}  <p className="pt-2"></p>
        <p className="text-lg font-bold">BOLDER</p> <p className="pt-2"></p>
        {t("aboutuscard8")}  <p className="pt-2"></p>
        <p className="text-lg font-bold">BIGGER</p> <p className="pt-2"></p>
        {t("aboutuscard9")}  <p className="pt-2"></p>
        </text>
      </div>
      <div className="pt-0 flex text-left">
      <text className="mr-8 ml-8 mb-4 text-xs text-gray-700 dark:text-gray-400 sm:block md:block lg:hidden">
        <p className="text-lg font-bold">BETTER</p> <p className="pt-2"></p>
        {t("aboutuscard7")}  <p className="pt-2"></p>
        <p className="text-lg font-bold">BOLDER</p> <p className="pt-2"></p>
        {t("aboutuscard8")}  <p className="pt-2"></p>
        <p className="text-lg font-bold">BIGGER</p> <p className="pt-2"></p>
        {t("aboutuscard9")}  <p className="pt-2"></p>
        </text>
      </div>
      <div></div>
    </div>
  );
}
