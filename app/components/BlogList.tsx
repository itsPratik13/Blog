import React from "react";
import { assets, blog_data } from "@/public/assets";
import BlogCard from "./BlogCard";

const BlogList = () => {
  return (
    <div>
      {/* categories */}
      <div className="flex justify-center gap-6 my-10">
        <button className="bg-black text-white py-1 px-4 rounded-sm">
          All
        </button>
        <button className=" text-black py-1 px-4 rounded-sm">Technology</button>
        <button className="text-black py-1 px-4 rounded-sm">Startup</button>
        <button className=" text-black py-1 px-4 rounded-sm">LifeStyle</button>
      </div>
      {/* lists of blogs */}
      <div className="flex flex-wrap justify-around gap-2 gap-y-10 mb-16 xl:mx-18">
        {blog_data.map((item) => {
          return <BlogCard key={item.id} title={item.title} image={item.image} category={item.category} description={item.description} />;
        })}
      </div>
    </div>
  );
};

export default BlogList;
