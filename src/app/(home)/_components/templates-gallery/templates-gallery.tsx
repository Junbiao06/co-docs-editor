"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { FullScreenLoader } from "@/components/full-screen-loader";

import { TEMPLATES } from "./constants";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "../../../../../convex/_generated/api";
import { useState } from "react";
import { toast } from "react-hot-toast";

const TemplatesGallery = () => {
  const router = useRouter();
  const create = useMutation(api.documents.create);
  const [isCreating, setIsCreating] = useState(false);

  const onTemplateClick = async (title: string, initialContent: string) => {
    if (isCreating) return;

    setIsCreating(true);
    try {
      const documentId = await create({ title, initialContent });
      toast.success("Document created successfully");
      window.open(`/document/${documentId}`, "_blank");
      // router.push(`/document/${documentId}`);
    } catch {
      toast.error("Error creating document");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <>
      {isCreating && <FullScreenLoader label="Creating document..." />}
      <div className="bg-gray-300 dark:bg-neutral-800">
        <div className="mx-auto flex flex-col gap-4 px-16 py-8">
          <h3 className="font-medium">Start a new document</h3>
          <Carousel>
            <CarouselContent>
              {TEMPLATES.map((template) => (
                <CarouselItem
                  key={template.id}
                  className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/6 2xl:basis-1/7 py-2 pl-6"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        onTemplateClick(template.label, template.initialContent)
                      }
                      className="group flex w-full flex-col gap-2 text-left cursor-pointer!"
                    >
                      <span className="relative aspect-3/4 w-full overflow-hidden rounded-lg border border-gray-300 bg-white shadow-sm transition-all duration-200 group-hover:border-sky-500 group-hover:ring-4 group-hover:ring-sky-500/20 group-hover:shadow-xl group-hover:shadow-slate-900/15 group-focus-visible:border-sky-500 group-focus-visible:ring-4 group-focus-visible:ring-sky-500/30 group-focus-visible:outline-none dark:border-neutral-600 dark:bg-neutral-200 dark:group-hover:border-sky-400">
                        <span
                          aria-hidden="true"
                          style={{
                            backgroundImage: `url(${template.imageUrl})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                          }}
                          className="absolute inset-0 transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className="absolute inset-0 bg-black/0 transition-colors duration-200 group-hover:bg-black/5 dark:group-hover:bg-white/10" />
                      </span>
                      <span className="w-full truncate px-2 text-md font-medium transition-colors duration-200 group-hover:text-sky-700 dark:group-hover:text-sky-300">
                        {template.label}
                      </span>
                    </button>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </>
  );
};

export default TemplatesGallery;
