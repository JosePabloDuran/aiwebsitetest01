"use client";

import React from "react";

export function Layout27() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 gap-y-12 md:grid-flow-row md:grid-cols-2 md:items-center md:gap-x-12 lg:gap-x-20">
          <div>
            <h2 className="heading-h3 mb-5 font-bold md:mb-6">
              Our Office Hours: Convenient Times for Your Dental Needs
            </h2>
            <p className="text-medium mb-6 md:mb-8">
              We are open Monday through Friday from 8 AM to 6 PM, and Saturday
              from 9 AM to 2 PM. Our dedicated team is here to accommodate your
              schedule and ensure your smile is our priority.
            </p>
            <div className="grid grid-cols-1 gap-6 py-2 sm:grid-cols-2">
              <div>
                <h3 className="heading-h2 mb-2 font-bold">Monday</h3>
                <p>8 AM to 6 PM</p>
              </div>
              <div>
                <h3 className="heading-h2 mb-2 font-bold">Saturday</h3>
                <p>9 AM to 2 PM</p>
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
