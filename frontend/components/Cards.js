import React from "react";
import "public/i18n.js";
import { useTranslation } from "react-i18next";

export default function Cards({ id, title, brief, category, cover }) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 max-w-44">
      <a href={`/store/${id}`}>
        <img
          className="rounded-lg object-cover max-h-44 max-w-44"
          src={"https://api.hugearns.com/v1/file/" + cover}
          alt=""
        />
      </a>
      <div className="p-2">
        <a href={`/store/${id}`}>
          <h5 className="mb-1 text-xs md:text-2xl font-bold tracking-tight text-gray-900 dark:text-white max-w-44">
            {title}
          </h5>
        </a>
        <p className="mb-1 text-xs text-gray-700 dark:text-gray-400 hidden md:block max-w-44">
          {brief}
        </p>
        <p className="mb-2 text-xs font-bold text-gray-700 dark:text-gray-400 max-w-44">
          {category}
        </p>
        <a
          href={`/store/${id}`}
          className="inline-flex items-center outline outline-2 px-2 rounded-full py-1 text-xs font-normal text-center text-black bg-white-700 h  over:bg-yellow-300 focus:ring-4 focus:outline-none focus:ring-yellow-300 dark:bg-yellow-600 dark:hover:bg-yellow-200 dark:focus:ring-yellow-800"
        >
          {t("shop20")}{" "}
        </a>
      </div>
      <div></div>
    </div>
  );
}
