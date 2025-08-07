"use client";

import React from "react";

export function Layout27() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 md:grid-flow-row md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <div>
            <h2 className="heading-h3 mb-5 font-bold md:mb-6">
              Experience a New Standard in Dental Care and Comfort
            </h2>
            <p className="text-medium mb-6 md:mb-8">
              At AstroDental, we prioritize your comfort and well-being. Our
              serene environment and advanced technology create a unique dental
              experience that leaves you feeling relaxed and confident.
            </p>
            <div className="grid grid-cols-1 gap-6 py-2 sm:grid-cols-2">
              <div>
                <h3 className="heading-h2 mb-2 font-bold">100%</h3>
                <p>Where Care Meets Cutting-Edge Technology</p>
              </div>
              <div>
                <h3 className="heading-h2 mb-2 font-bold">100%</h3>
                <p>Your Smile Deserves the Best</p>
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
