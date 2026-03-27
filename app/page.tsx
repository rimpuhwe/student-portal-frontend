"use client";
import Image from "next/image";

export default function Home() {
    return(
        <div className="bg-white text-black">
        <Image src="https://res.cloudinary.com/dcgmi6w24/image/upload/v1774632060/SheCanCODE-Logo_gwqznl.png" alt="SheCanCode Bootcamp" width={300} height={150} />
        <h1 className="text-3xl font-bold underline">
        Welcome to SheCanCode Bootcamp!
        </h1>
        </div>
    )
  
}
