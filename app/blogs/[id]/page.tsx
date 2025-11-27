import Footer from "@/app/components/Footer";
import { assets, blog_data } from "@/public/assets";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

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

  return ( blog?<>
    <div className="bg-gray-200 px-5 py-5">
      <div className="flex justify-between items-center">
      <Link href="/">
        <Image src={assets.logo} width={180} alt="" className="w-[130px]" />
       </Link>
        <button
          className="flex items-center gap-2 font-medium py-1 px-3 border border-solid border-black 
          shadow-[-7px_7px_0px_#000000] hover:bg-black hover:text-white hover:shadow-none cursor-pointer"
        >
          Get Started
          <Image
            src={assets.arrow}
            height={15}
            width={15}
            alt=""
            className=""
          />
        </button>
      </div>
      <div className="text-center my-24">
      <h1 className="font-semibold text-2xl max-w-[700px] mx-auto"> {blog?.title}</h1>
      <Image src={blog.author_img} alt="" width={60} height={60} className="mx-auto mt-6 border border-white rounded-full"/>
      <p className="mx-auto mt-2 ">{blog.author}</p>
      </div>
    
    </div>
    <div className="mx-5 max-w-[800px] md:mx-auto mt-[-100px] mb-10">
        <Image src={blog.image} alt="" className=""/>
        <p className="pt-5">{blog.description}</p>

    </div>
    <p className="font-semibold text-center">Share this on social media</p>
    <div className="flex items-center justify-center">
        <Image src={assets.facebook_icon} alt="" width={50} />
        <Image src={assets.twitter_icon} alt="" width={50} />
        <Image src={assets.googleplus_icon} alt="" width={50} />

    </div>
    <Footer/>
    </> : <div className="text-5xl text-center">Blog not found!</div>
  );
}
