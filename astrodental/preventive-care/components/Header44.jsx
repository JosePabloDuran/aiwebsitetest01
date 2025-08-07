"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Header44() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="w-full max-w-lg">
          <p className="mb-3 font-semibold md:mb-4">Essential</p>
          <h1 className="heading-h1 mb-5 font-bold md:mb-6">
            Preventive Care Matters
          </h1>
          <p className="text-medium">
            Safeguard your smile with our comprehensive preventive care tailored
            for your unique dental needs.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
            <Button title="Learn More">Learn More</Button>
            <Button title="Get Started" variant="secondary">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
