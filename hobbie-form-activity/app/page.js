import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-start gap-12 py-20 px-16 bg-white dark:bg-teal-300 sm:items-start">

        {/* Carousel */}
        <Carousel className="w-full max-w-md">
          <CarouselContent>
            <CarouselItem>
              <div className="h-40 w-full rounded-xl bg-rose-200 flex items-center justify-center text-black font-semibold">
                Slide 1
              </div>
            </CarouselItem>

            <CarouselItem>
              <div className="h-40 w-full rounded-xl bg-yellow-200 flex items-center justify-center text-black font-semibold">
                Slide 2
              </div>
            </CarouselItem>

            <CarouselItem>
              <div className="h-40 w-full rounded-xl bg-sky-200 flex items-center justify-center text-black font-semibold">
                Slide 3
              </div>
            </CarouselItem>
          </CarouselContent>

          <CarouselPrevious />
          <CarouselNext />
        </Carousel>

        {/* Text Section */}
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Playful tech‑meets‑kitchen vibes🔥
          </h1>

          <p className="max-w-md text-lg leading-8 text-zinc-800 dark:text-zinc-800">
            Recipe for Food Lovers: Explore the perfect blend of code and cuisine.
          </p>
        </div>
      </main>
    </div>
  );
}