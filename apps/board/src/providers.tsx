'use client';

import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@moonwitness/ui/components/tooltip';
import { ThemeProvider } from '@moonwitness/ui/themes';
import { MotionConfig } from 'motion/react';
import { AuthProvider } from '@/hooks/use-auth';

export function BoardProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
      })
  );
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <TooltipProvider>
          <AuthProvider>
            <ThemeProvider
              defaultMode="dark"
              defaultSkin="moonwitness-ink"
              defaultDensity="comfortable"
              storageKey="mw-board-theme"
            >
              {children}
            </ThemeProvider>
          </AuthProvider>
        </TooltipProvider>
      </MotionConfig>
    </QueryClientProvider>
  );
}
