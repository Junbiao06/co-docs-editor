"use client";

import { SearchIcon, XIcon } from "lucide-react";
import { useRef, useState } from "react";

import { Input } from "@/components/ui/input";
import { useSearchParam } from "@/hooks/use-search-param";

const SearchInput = () => {
  const [, setSearchParam] = useSearchParam("search");
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const clearSearch = () => {
    setValue("");
    inputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSearchParam(value);
    inputRef.current?.blur();
  };

  return (
    <form
      className="relative flex flex-1 items-center justify-center"
      onSubmit={handleSubmit}
    >
      <button
        type="submit"
        aria-label="Search"
        className="absolute left-2 top-1/2 inline-flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-200/80 hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-neutral-100"
      >
        <SearchIcon className="size-4" />
      </button>
      <Input
        ref={inputRef}
        type="text"
        aria-label="Search documents"
        placeholder="Search..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="h-12 w-full rounded-full border-none bg-[#F0F4F8] pl-14 pr-12 text-foreground placeholder:font-playwrite placeholder:text-neutral-800 focus:bg-white focus-visible:ring-0 focus-visible:shadow-[0_1px_1px_0_rgba(65,69,73,.3),0_1px_3px_1px_rgba(65,69,73,.15)] dark:bg-input/30 dark:placeholder:text-neutral-400 dark:focus:bg-input/50 dark:focus-visible:shadow-[0_1px_1px_0_rgba(0,0,0,.45),0_1px_3px_1px_rgba(0,0,0,.35)] md:text-base"
      />
      {value.length > 0 && (
        <button
          type="button"
          aria-label="Clear search"
          onMouseDown={(event) => event.preventDefault()}
          onClick={clearSearch}
          className="absolute right-2 top-1/2 inline-flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-200/80 hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none dark:text-neutral-400 dark:hover:bg-white/10 dark:hover:text-neutral-100"
        >
          <XIcon className="size-4" />
        </button>
      )}
    </form>
  );
};

export default SearchInput;

