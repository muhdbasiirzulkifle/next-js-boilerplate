import "@/styles/globals.css";
import type { Metadata } from "next";
import { QueryProvider } from "@/components/providers/QueryProvider";

export const metadata: Metadata = {
  title: "Modern JS Boilerplate",
  description: "Next.js + Drizzle + NextAuth + Tailwind + Query",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <QueryProvider>
          <div className="container py-8">
            {children}
          </div>
        </QueryProvider>
      </body>
    </html>
  );
}

