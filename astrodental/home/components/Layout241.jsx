"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { ChevronRight, RelumeIcon } from "relume-icons";

export function Layout241() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="flex flex-col">
          <div className="mb-12 md:mb-18 lg:mb-20">
            <div className="w-full max-w-lg">
              <p className="mb-3 font-semibold md:mb-4">Services</p>
              <h2 className="heading-h2 mb-5 font-bold md:mb-6">
                Elevate Your Smile with Our Expertise
              </h2>
              <p className="text-medium">
                At AstroDental, we offer a comprehensive range of services
                designed to enhance your dental health and appearance. Our
                skilled team utilizes the latest technology to ensure your
                experience is both comfortable and effective.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 items-start justify-center gap-y-12 md:grid-cols-3 md:gap-x-8 md:gap-y-16 lg:gap-x-12">
            <div className="flex w-full flex-col">
              <div className="mb-5 md:mb-6">
                <RelumeIcon className="size-12 text-scheme-text" />
              </div>
              <h3 className="heading-h4 mb-5 font-bold md:mb-6">
                Transform Your Smile with Cosmetic Dentistry
              </h3>
              <p>
                Achieve the smile of your dreams with our personalized cosmetic
                solutions.
              </p>
            </div>
            <div className="flex w-full flex-col">
              <div className="mb-5 md:mb-6">
                <RelumeIcon className="size-12 text-scheme-text" />
              </div>
              <h3 className="heading-h4 mb-5 font-bold md:mb-6">
                Straighten Your Teeth with Invisalign®
              </h3>
              <p>
                Experience the freedom of a clear, comfortable aligner system.
              </p>
            </div>
            <div className="flex w-full flex-col">
              <div className="mb-5 md:mb-6">
                <RelumeIcon className="size-12 text-scheme-text" />
              </div>
              <h3 className="heading-h4 mb-5 font-bold md:mb-6">
                Restore Your Smile with Dental Implants
              </h3>
              <p>
                Our durable implants provide a permanent solution for missing
                teeth.
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
            <Button variant="secondary">Learn More</Button>
            <Button
              iconRight={<ChevronRight className="text-scheme-text" />}
              variant="link"
              size="link"
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
