"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

export function ThemeProvider({
  children,
  scriptProps,
  ...props
}: ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      // its script runs once, from the server's markup; one React makes in the browser (a remount)
      // would never run and React warns about it, so there it is a plain-text data block instead
      scriptProps={{
        type: typeof window === "undefined" ? undefined : "text/plain",
        ...scriptProps,
      }}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
