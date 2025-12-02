import { assets } from "@/public/assets";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const SideBar = () => {
  return (
    <div className="flex flex-col bg-slate-100">
      <Link href="/"className="px-2 py-3 border border-black">
        <Image src={assets.logo} width={120} alt="" />
      </Link>
      <div className="w-48 h-[100vh] relative py-12 border border-black">
        <div className="w-auto absolute right-0">
          <Link href="/admin/addblog" className="flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000000]">
            <Image src={assets.add_icon} alt="" width={30} /> <p>Add Blog</p>
          </Link>
          <Link href="/admin/bloglist"
            className="mt-5 flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000000]"
          >
            <Image src={assets.blog_icon} alt="" width={30} /> <p>Blog List</p>
          </Link>
          <Link href="/admin/subscriptions"
            className="mt-5 flex items-center border border-black gap-3 font-medium px-3 py-2 bg-white shadow-[-5px_5px_0px_#000000]"
          >
            <Image src={assets.email_icon} alt="" width={30} /> <p className="whitespace-nowrap">Subscriptions</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
