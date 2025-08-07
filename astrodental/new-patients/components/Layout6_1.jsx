"use client";

import React from "react";

export function Layout6_1() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 md:grid-flow-row md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <div>
            <h1 className="heading-h3 mb-5 font-bold md:mb-6">
              Welcome to AstroDental: Your First Visit Awaits with a Special
              Offer!
            </h1>
            <p className="text-medium mb-6 md:mb-8">
              At AstroDental, we want your first experience to be exceptional.
              Enjoy a complimentary whitening treatment when you schedule your
              first appointment with us.
            </p>
            <div className="grid grid-cols-1 gap-6 py-2 sm:grid-cols-2">
              <div>
                <h6 className="heading-h6 mb-3 font-bold md:mb-4">
                  Special Offer
                </h6>
                <p>
                  Enjoy a free whitening treatment with your first appointment.
                  [Book Your First Appointment]
                </p>
              </div>
              <div>
                <h6 className="heading-h6 mb-3 font-bold md:mb-4">
                  What to Expect
                </h6>
                <p>
                  We’ll guide you through every step of your visit for a
                  seamless experience.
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
