"use client";

import React from "react";

export function Layout6() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 md:grid-flow-row md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <div>
            <h1 className="heading-h3 mb-5 font-bold md:mb-6">
              Transform Your Smile with Our Professional Teeth Whitening
              Services
            </h1>
            <p className="text-medium mb-6 md:mb-8">
              Experience a brighter, more confident smile with our expert teeth
              whitening. Our advanced techniques can lighten your teeth up to 8
              shades.
            </p>
            <div className="grid grid-cols-1 gap-6 py-2 sm:grid-cols-2">
              <div>
                <h6 className="heading-h6 mb-3 font-bold md:mb-4">
                  Quick Results
                </h6>
                <p>
                  Achieve noticeable brightness in just one visit to our clinic.
                </p>
              </div>
              <div>
                <h6 className="heading-h6 mb-3 font-bold md:mb-4">
                  Safe & Effective
                </h6>
                <p>
                  Our whitening solutions are designed to protect your enamel
                  while delivering stunning results.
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
