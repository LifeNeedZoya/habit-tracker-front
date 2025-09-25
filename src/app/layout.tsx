import { AppSidebar, MobileHeader } from "@/components";
import { SidebarProvider } from "@/components/ui/sidebar";

import type { Metadata } from "next";
import type React from "react";
import { Suspense } from "react";
import "./globals.css";
import { QueryProvider } from "./providers/query-provider";

export const metadata: Metadata = {
  title: "My app",
  description: "My app",
  generator: "my app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans `}>
        <SidebarProvider>
          <div className="flex min-h-screen w-full">
            <AppSidebar />
            <div className="flex flex-1 flex-col">
              <Suspense fallback={<div>Loading...</div>}>
                <MobileHeader />
                <QueryProvider>
                  <main className="flex-1 p-4 md:p-6">{children}</main>
                </QueryProvider>
              </Suspense>
            </div>
          </div>
        </SidebarProvider>
      </body>
    </html>
  );
}
