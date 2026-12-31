"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { useState, type ReactNode } from "react";
import { Toaster } from "sonner";

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  return <QueryClientProvider client={queryClient}><ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light" enableSystem={false}>{children}<Toaster richColors position="top-right" /></ThemeProvider></QueryClientProvider>;
}
