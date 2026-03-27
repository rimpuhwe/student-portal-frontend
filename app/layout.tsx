import "./globals.css";
import { Oxanium } from "next/font/google";
import { cn } from "@/lib/utils";

const oxanium = Oxanium({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en" className={cn("bg-white text-slate-900 antialiased light", "font-sans", oxanium.variable)}>
      
      <body >
        {children}
      </body>
     
    </html>
  );
}
