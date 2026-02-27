"use client"
import * as React from "react"
import { Calendar } from "@/components/ui/calendar"
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Home() {

  const [date, setDate] = React.useState(new Date())

  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 font-sans dark:bg-green-950">

      <h1 className="text-4xl font-bold mt-8 dark:bg-green-950">Laurel's Recipe🧑🏽‍🍳💻 🌿🥣 </h1>

      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-start gap-12 py-20 px-16 bg-white dark:bg-teal-300 sm:items-start">

        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-lg border"
        />

        <Carousel className="w-full max-w-md">
          <CarouselContent>

            <CarouselItem>
              <div className="relative h-48 w-full overflow-hidden rounded-xl">
                <Image
                  src="/salad.jpg"
                  alt="Delicious dish 1"
                  fill
                  className="object-cover"
                />
              </div>
            </CarouselItem>

            <CarouselItem>
              <div className="h-40 w-full rounded-xl bg-yellow-200 flex items-center justify-center text-black font-semibold">
                <Image 
                  src="/jollof-rice.jpg"
                  alt="Jollof Rice"
                  width={500}
                  height={500}
                />
              </div>
            </CarouselItem>

            <CarouselItem>
              <div className="h-40 w-full rounded-xl bg-sky-200 flex items-center justify-center text-black font-semibold">
                <Image
                  src="/yummy.jpg"
                  alt="Delicious dish 3"
                  width={250}
                  height={100}
                />
              </div>
            </CarouselItem>

          </CarouselContent>

          <CarouselPrevious />
          <CarouselNext />
        </Carousel>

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