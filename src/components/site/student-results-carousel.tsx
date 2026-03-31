"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

type StudentResultsCarouselProps = {
  images: readonly {
    src: string;
    alt: string;
  }[];
};

function isNeighbor(index: number, current: number, total: number) {
  const previous = (current - 1 + total) % total;
  const next = (current + 1) % total;

  return index === previous || index === next;
}

export function StudentResultsCarousel({
  images,
}: StudentResultsCarouselProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const plugin = useRef(
    Autoplay({
      delay: 2400,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  );

  useEffect(() => {
    if (!api) {
      return;
    }

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-6 left-0 z-10 w-10 bg-gradient-to-r from-background via-background/92 to-transparent md:w-24" />
      <div className="pointer-events-none absolute inset-y-6 right-0 z-10 w-10 bg-gradient-to-l from-background via-background/92 to-transparent md:w-24" />

      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        opts={{
          align: "center",
          loop: true,
        }}
        className="mx-auto"
        onMouseEnter={() => plugin.current.stop()}
        onMouseLeave={() => plugin.current.play()}
        onWheelCapture={(event) => {
          if (!api || Math.abs(event.deltaY) < Math.abs(event.deltaX)) {
            return;
          }

          event.preventDefault();

          if (event.deltaY > 0) {
            api.scrollNext();
          } else {
            api.scrollPrev();
          }
        }}
      >
        <CarouselContent className="h-[24rem] items-center gap-3 sm:h-[29rem] sm:gap-5 lg:h-[34rem] lg:gap-6">
          {images.map((image, index) => {
            const active = current === index;
            const adjacent = isNeighbor(index, current, images.length);

            return (
              <CarouselItem
                key={image.src}
                className="basis-[76%] sm:basis-[42%] lg:basis-[24%]"
              >
                <div className="flex h-full items-center justify-center py-2">
                  <div
                    className={cn(
                      "relative w-full overflow-hidden rounded-[1.8rem] border bg-white transition-all duration-700 ease-out",
                      active &&
                        "z-20 scale-100 border-brand/25 shadow-[0_28px_80px_rgba(16,34,32,0.16)]",
                      adjacent &&
                        "z-10 scale-[0.92] border-brand/12 shadow-[0_16px_36px_rgba(16,34,32,0.08)]",
                      !active &&
                        !adjacent &&
                        "scale-[0.82] border-brand/8 shadow-[0_8px_24px_rgba(16,34,32,0.05)]",
                    )}
                  >
                    <div
                      className={cn(
                        "relative aspect-[4/5] overflow-hidden transition-all duration-700 ease-out",
                        active ? "opacity-100" : "opacity-60",
                      )}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        unoptimized
                        sizes="(min-width: 1024px) 26vw, (min-width: 640px) 42vw, 76vw"
                        className={cn(
                          "object-cover transition-all duration-700 ease-out",
                          active
                            ? "scale-100 blur-0 saturate-100"
                            : "scale-[0.97] blur-[0.2px] saturate-75",
                        )}
                      />
                      <div
                        className={cn(
                          "absolute inset-0 transition-all duration-700 ease-out",
                          active
                            ? "bg-transparent opacity-0"
                            : "bg-[linear-gradient(180deg,rgba(16,34,32,0.16),rgba(16,34,32,0.48))] opacity-100",
                        )}
                      />
                    </div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
      </Carousel>

      <div className="mt-6 flex items-center justify-center gap-2">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            aria-label={`Show result ${index + 1}`}
            className={cn(
              "h-2.5 rounded-full transition-all duration-300",
              current === index
                ? "w-8 bg-brand"
                : "w-2.5 bg-night/18 hover:bg-night/30",
            )}
            onClick={() => api?.scrollTo(index)}
          />
        ))}
      </div>
    </div>
  );
}
