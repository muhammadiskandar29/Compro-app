import React from "react";
import Link from "next/link";

export default function CardWorkRow({ id, title, brief, cover }) {
  // Function to limit characters
  const truncateText = (text, limit) => {
    if (text.length > limit) {
      return text.substring(0, limit) + "...";
    }
    return text;
  };

  return (
    <div className="row-span-1 col-span-1">
      <div className="flex flex-col bg-yellow-300 border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 ">
        <div className="basis-1/2">
          <Link href={`/work/${id}`}>
            <img
              className="rounded-lg object-cover w-full h-44"
              src={"https://api.hugearns.com/v1/file/" + cover}
              alt=""
            />
          </Link>
        </div>

        <div className="basis-1/2 p-4">
          <Link href={`/work/${id}`}>
            <h5 className="text-xl font-bold uppercase text-start text-black h-[90px]">
              {title}
            </h5>
          </Link>
          <p className="hidden md:block text-sm font-semibold capitalize justify-left text-black py-4">
            {truncateText(brief, 250)}
          </p>
          <Link
            href={`/work/${id}`}
            className="inline-flex items-center px-3 rounded-full py-2 text-xs font-medium text-center text-white bg-navy hover:bg-white focus:ring-4"
          >
            View More{" "}
            <svg
              aria-hidden="true"
              className="w-4 h-4 ml-2 -mr-1"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
