"use client";

import Container from "@/components/ui/Container";

import HeroBackground from "./hero/HeroBackground";
import HeroContent from "./hero/HeroContent";
import HeroProduct from "./hero/HeroProduct";

export default function HeroV2() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#06183D]">
      <HeroBackground />

      <Container className="relative z-10">
        <div
          className="
            grid
            min-h-screen
            items-center
            gap-12
            pt-28
            pb-16
            sm:gap-14
            sm:pt-32
            sm:pb-20
            lg:gap-6
            lg:grid-cols-[48%_52%]
            lg:pb-24
            xl:grid-cols-[47%_53%]
            xl:gap-0
          "
        >
          <div
            className="
              relative
              flex
              items-center
              justify-center
              order-2
              pl-0
              lg:order-1
              lg:justify-start
              lg:pl-12
              xl:pl-16
              2xl:pl-20
              lg:-translate-x-18
            "
          >
            <HeroContent />
          </div>

          <div
            className="
              relative
              flex
              items-center
              justify-center
              order-1
              mx-auto
              w-full
              max-w-[680px]
              lg:order-2
              lg:max-w-none
              lg:-ml-6
              xl:-ml-2
              2xl:-ml-20
              lg:-translate-y-50
            "
          >
            <HeroProduct />
          </div>
        </div>
      </Container>
    </section>
  );
}

