"use client";
import Image from "next/image";
import React from "react";
import { assets } from "@/public/assets";
import Link from "next/link";



const Header = () => {
  return (
    <div className="py-5 px-5 md:px-12 lg:px-26">
      {/* logo and get started button  */}
      
      <div className="flex items-center justify-between">
      <Link href="/">
        <Image src={assets.logo} height={120} width={120} alt="" />
        </Link>
        <button className="flex items-center gap-2 font-medium py-1 px-3 border border-solid border-black shadow-[-7px_7px_0px_#000000] hover:bg-black hover:text-white hover:shadow-none cursor-pointer">
          Get Started <Image src={assets.arrow} height={15} width={15} alt="" className="" />
        </button>
      </div>
      {/* title and text */}
      <div className="flex flex-col justify-center items-center py-10 gap-4">
        <h1 className="text-5xl font-bold">Latest Blogs</h1>
        <p className="max-w-4xl">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque, ex et?
          Neque impedit expedita, veritatis accusantium, quas rerum doloremque
          voluptas recusandae quam laudantium id voluptatem animi, perferendis
          totam voluptatum? Ea.
        </p>
      </div>
      {/* email subscription */}
      <form className="flex items-center justify-between max-w-[500px] mx-auto scale-90  mt-10 border border-solid border-black shadow-[-7px_7px_0px_#000000]">
        <input placeholder="Enter your email" type="email" className="pl-4 outline-none"/>
        <button type="submit" className="border-l border-black py-4 px-4 active:bg-gray-600 active:text-white cursor-pointer">Subscribe</button>

      </form>
    </div>
  );
};

export default Header;
