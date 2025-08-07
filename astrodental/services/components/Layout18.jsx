"use client";

import React from "react";
import { RelumeIcon } from "relume-icons";

export function Layout18() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <div>
            <h3 className="heading-h3 mb-5 font-bold md:mb-6">
              Restorative Dentistry: Transforming Smiles with Precision and Care
            </h3>
            <p className="text-medium mb-5 md:mb-6">
              At AstroDental, we specialize in restorative dentistry to bring
              back your smile's natural beauty. Our advanced techniques ensure
              comfort and lasting results.
            </p>
            <ul className="grid grid-cols-1 gap-4 py-2">
              <li className="flex self-start">
                <div className="mr-4 flex-none self-start">
                  <RelumeIcon className="size-6 text-scheme-text" />
                </div>
                <p>Dental Implants: A permanent solution for missing teeth.</p>
              </li>
              <li className="flex self-start">
                <div className="mr-4 flex-none self-start">
                  <RelumeIcon className="size-6 text-scheme-text" />
                </div>
                <p>
                  Crowns & Bridges: Restore strength and functionality to your
                  teeth.
                </p>
              </li>
              <li className="flex self-start">
                <div className="mr-4 flex-none self-start">
                  <RelumeIcon className="size-6 text-scheme-text" />
                </div>
                <p>
                  Tooth-Colored Fillings: Seamless repairs for a natural look.
                </p>
              </li>
            </ul>
          </div>
          <img
            src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg"
            className="w-full rounded-image object-cover"
            alt="Relume placeholder image"
          />
        </div>
      </div>
    </section>
  );
}
