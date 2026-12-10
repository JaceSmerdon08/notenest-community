import type { ReactNode } from "react";
export function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen justify-center bg-muted py-0 sm:py-8">
      <div className="relative flex min-h-screen w-full max-w-md flex-col bg-background sm:min-h-[760px] sm:rounded-3xl sm:border sm:shadow-xl">
        {children}
      </div>
    </div>
  );
}
