import { blog_data } from "@/public/assets";
import { StaticImageData } from "next/image";

interface BlogPost {
  id: number;
  title: string;
  description: string;
  image: StaticImageData;
  date: number;
  category: string;
  author: string;
  author_img: StaticImageData;
}

interface ParamProps {
  params: { id: string };
}

export default async function Page({ params }: ParamProps) {
  // 'params' might be a Promise in the new Next.js
  const { id } = await params; // unwrap the promise
  const blog = blog_data.find((b) => b.id === Number(id));

  return (
    <div>
      <h1>{blog?.title}</h1>
      <p>{blog?.description}</p>
      <p>Category: {blog?.category}</p>
      <p>Author: {blog?.author}</p>
    </div>
  );
}
