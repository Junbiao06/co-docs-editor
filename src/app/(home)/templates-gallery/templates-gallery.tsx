"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { TEMPLATES } from "./constants";

const TemplatesGallery = () => {
  const isCreating = false;
  return (
    <div className="bg-gray-300 dark:bg-neutral-800">
      <div className="mx-auto flex flex-col gap-4 px-16 py-6">
        <h3 className="font-medium">Start a new document</h3>
        <Carousel>
          <CarouselContent>
            {TEMPLATES.map((template) => (
              <CarouselItem
                key={template.id}
                className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 2xl:basis-1/6 pl-4"
              >
                <div className="flex flex-col gap-2">
                  <button
                    disabled={isCreating}
                    onClick={() => {}}
                    style={{
                      backgroundImage: `url(${template.imageUrl})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundRepeat: "no-repeat",
                    }}
                    className="aspect-3/4 w-full rounded-lg border border-gray-300 bg-white p-4 text-center shadow-sm transition-colors hover:border-neutral-500 focus-visible:border-neutral-500 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-600 dark:bg-neutral-200 dark:hover:border-neutral-300 dark:focus-visible:border-neutral-300"
                  />
                  <p className="truncate text-md font-medium px-2">
                    {template.label}
                  </p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </div>
  );
};

export default TemplatesGallery;

