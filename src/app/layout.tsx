import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { clerkTheme, cn } from "@/lib/utils";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ouro",
  description: "A little more space to think",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider appearance={clerkTheme}>
      <html lang="en" className={cn("font-normal", inter.className)}>
        <body>{children}</body>
      </html>
    </ClerkProvider>
  );
}
