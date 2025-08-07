"use client";

import React from "react";

export function Layout6() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 md:grid-flow-row md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <div>
            <h1 className="heading-h3 mb-5 font-bold md:mb-6">
              Insurance and Financing Options Tailored for You
            </h1>
            <p className="text-medium mb-6 md:mb-8">
              At AstroDental, we prioritize your comfort and convenience. We
              accept a wide range of insurance plans and provide flexible
              financing options to accommodate your budget.
            </p>
            <div className="grid grid-cols-1 gap-6 py-2 sm:grid-cols-2">
              <div>
                <h6 className="heading-h6 mb-3 font-bold md:mb-4">
                  Insurance Plans
                </h6>
                <p>
                  We accept most major insurance plans to make your dental care
                  accessible.
                </p>
              </div>
              <div>
                <h6 className="heading-h6 mb-3 font-bold md:mb-4">
                  Flexible Financing
                </h6>
                <p>
                  Explore our financing options designed to fit your needs and
                  budget.
                </p>
              </div>
            </div>
          </div>
          <div>
            <img
              src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg"
              className="w-full rounded-image object-cover"
              alt="Relume placeholder image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
