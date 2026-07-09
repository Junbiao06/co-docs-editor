"use client";

import { parseAsString, useQueryState } from "nuqs";

export function useSearchParam(key: string) {
  return useQueryState(
    key,
    parseAsString.withDefault("").withOptions({ clearOnDefault: true }),
  );
}

// withDefault("") is used to ensure that the search param is always a string, even if it's not present in the URL. This prevents potential type errors when using the value. withOptions({ clearOnDefault: true }) is used to remove the search param from the URL when its value is the default (empty string in this case). This keeps the URL clean and avoids unnecessary query parameters.
