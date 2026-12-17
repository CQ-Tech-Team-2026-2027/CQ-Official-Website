"use client";

import { useEffect, useRef } from "react";

/**
 * Revokes any active blob/object URLs returned by `getUrls` when the owning component unmounts.
 */
export function useObjectUrlCleanup(
  getUrls: () => readonly (string | null | undefined)[],
) {
  const latestGetterRef = useRef(getUrls);

  useEffect(() => {
    latestGetterRef.current = getUrls;
  }, [getUrls]);

  useEffect(
    () => () => {
      for (const url of latestGetterRef.current()) {
        if (url) URL.revokeObjectURL(url);
      }
    },
    [],
  );
}
