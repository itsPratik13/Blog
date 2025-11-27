"use client"
import React, { useState } from "react";
import { assets, blog_data } from "@/public/assets";
import BlogCard from "./BlogCard";

const BlogList = () => {
    const[category, setCategory]=useState("All");
  return (
    <div>
      {/* categories */}
      <div className="flex justify-center gap-6 my-10 ">
        <button className={category=='All'?"bg-black text-white py-1 px-4 rounded-sm cursor-pointer":"text-black py-1 px-4 rounded-sm cursor-pointer"}  onClick={()=>setCategory('All')}>
          All
        </button>
        <button className={category=='Technology'?"bg-black text-white py-1 px-4 rounded-sm cursor-pointer":"text-black py-1 px-4 rounded-sm cursor-pointer"} onClick={()=>setCategory('Technology')}>Technology</button>
        <button className={category=='Startup'?"bg-black text-white py-1 px-4 rounded-sm cursor-pointer":"text-black py-1 px-4 rounded-sm cursor-pointer"} onClick={()=>setCategory('Startup')}>Startup</button>
        <button className={category=='LifeStyle'?"bg-black text-white py-1 px-4 rounded-sm cursor-pointer":"text-black py-1 px-4 rounded-sm cursor-pointer"} onClick={()=>setCategory('LifeStyle')}>LifeStyle</button>
      </div>
      {/* lists of blogs */}
      <div className="flex flex-wrap justify-around gap-2 gap-y-10 mb-16 xl:mx-18">
        {blog_data.filter((item)=>category==="All"?true:item.category==category).map((item) => {
          return <BlogCard key={item.id} id={item.id} title={item.title} image={item.image} category={item.category} description={item.description} />;
        })}
      </div>
    </div>
  );
};

export default BlogList;
