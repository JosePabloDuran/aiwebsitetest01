"use client";

import React from "react";

export function Layout6() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 md:grid-flow-row md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <div>
            <h1 className="heading-h3 mb-5 font-bold md:mb-6">
              Visit Us at AstroDental: Your Destination for Exceptional Dental
              Care
            </h1>
            <p className="text-medium mb-6 md:mb-8">
              Located in the heart of Miami, we invite you to experience our
              state-of-the-art clinic. Our team is dedicated to providing you
              with the highest level of care.
            </p>
            <div className="grid grid-cols-1 gap-6 py-2 sm:grid-cols-2">
              <div>
                <h6 className="heading-h6 mb-3 font-bold md:mb-4">
                  Our Location
                </h6>
                <p>
                  1230 Coral Way, Miami, FL 33145 – Easy access and ample
                  parking available.
                </p>
              </div>
              <div>
                <h6 className="heading-h6 mb-3 font-bold md:mb-4">
                  Contact Us
                </h6>
                <p>
                  Reach us at (305) 555-2786 or hello@astrodental.com for
                  inquiries.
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
