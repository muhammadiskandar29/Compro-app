import React from "react";
import Link from "next/link";

export default function CardWork({ id, title, brief, cover }) {
  return (
    <div className="flex flex-col bg-yellow-300 border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 lg:flex-row row-span-2 col-span-2 ">
      <div className="basis-1/2">
        <Link href={`/work/${id}`}>
          <img
            className="rounded-lg object-cover h-full w-full"
            src={"https://api.hugearns.com/v1/file/" + cover}
            alt=""
          />
        </Link>
      </div>

      <div className="p-2 basis-1/2">
        <Link href={`/work/${id}`}>
          <h5 className=" text-xs md:text-xl font-bold uppercase text-start text-black p-4">
            {title}
          </h5>
        </Link>
        <p className="text-xs md:text-sm font-semibold capitalize justify-left text-black px-4 pb-4">
          {brief}
        </p>
        <Link
          href={`/work/${id}`}
          className="ml-4 inline-flex items-center px-3 rounded-full py-2 text-xs font-medium text-center text-white bg-navy hover:bg-white focus:ring-4 "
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
  );
}
