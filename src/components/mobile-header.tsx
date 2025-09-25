"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { TimerResetIcon } from "lucide-react";

export function MobileHeader() {
  return (
    <header className="flex h-16 items-center gap-4 border-b bg-background px-4 md:hidden">
      <SidebarTrigger className="size-8 rounded-md border border-border bg-background text-foreground shadow-sm hover:bg-accent hover:text-accent-foreground transition-colors" />
      <div className="flex items-center gap-2">
        <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <TimerResetIcon className="size-4" />
        </div>
        <span className="text-lg font-bold">Focus</span>
      </div>
    </header>
  );
}
