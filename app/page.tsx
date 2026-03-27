"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight} from "lucide-react";
import { useState} from "react";
import {useRouter} from "next/navigation";



export default function Home() {
 const router = useRouter();
 const [loading, setLoading] = useState(false);

 const handleContinue = () => {
   setLoading(true);
   setTimeout(() => {
     router.push("/login");
   }, 1000); 
 };

 return (
    <div className=" homepage-container bg-gray-100 flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-5xl font-bold text-[#29abe2] text-center">Welcome to SheCanCode Student Portal</h1>
        <p className="text-xl text-center text-gray-500 mt-5">Learn, build, and grow with our immersive coding program.</p>

        <div className=" mt-10 w-60 h-15">
            <Button variant="default" size="lg" className="w-full h-full text-md" onClick={handleContinue} disabled={loading}>
             {loading && (
               <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              )}

               {loading ? "Continue to Dashboard..." : "Continue to Dashboard"}

               {!loading && <ArrowRight />}
            </Button>
        </div>
    </div>

  );
}
