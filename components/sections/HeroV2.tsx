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

            pt-32
            pb-24

            lg:grid-cols-[48%_52%]
            lg:gap-6

            xl:grid-cols-[47%_53%]
            xl:gap-0
          "
        >

          {/* IZQUIERDA */}

          <div
            className="
              relative
              flex
              items-center
              justify-center
              pl-8
              lg:pl-12
              xl:pl-16
              2xl:pl-20

              -translate-x-18
            "
          >
            <HeroContent />
          </div>

          {/* DERECHA */}

          <div
            className="
              relative
              flex
              items-center
              justify-center

              -ml-6
              xl:-ml-2
              2xl:-ml-20

              -translate-y-50
            "
          >
            <HeroProduct />
          </div>

        </div>

      </Container>

    </section>
  );
}

