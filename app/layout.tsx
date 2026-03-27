"use client";

import "./globals.css";
import { Oxanium } from "next/font/google";
import { cn } from "@/lib/utils";

const oxanium = Oxanium({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en" className={cn("text-slate-900 antialiased light", "font-roboto")}>
      
     <body>
      {children}
     </body>
     
    </html>
  );
}
