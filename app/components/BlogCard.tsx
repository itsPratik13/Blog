import React from 'react'
import { assets } from '@/public/assets'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

interface BlogCardProps{
    title:string,
    image:string | StaticImageData,
    description:string,
    category:string,
    id:number
}
const BlogCard:React.FC<BlogCardProps> = ({title,image,description,category,id}) => {
  return (
    <div className='max-w-[330px] bg-white border-1 border-black hover:shadow-[-7px_7px_0px_#000000]'>
        <Link href={`/blogs/${id}`}>
      <Image src={image} alt='' width={300} height={300} className='border-black'/>
      </Link>
      <p className='ml-5 mt-5 px-1 inline-block bg-black text-white text-sm'>{category}</p>
      <div className='p-5'>
        <h5 className='mb-2 text-lg font-medium tracking-tight text-gray-900'>{title}</h5>
        <p className='mb-3 text-sm tracking-tight text-gray-700'>{description}</p>
        <Link href={`/blogs/${id}`}>
        <div className='gap-3 inline-flex items-center font-semibold py-2 text-center cursor-pointer'>
            Read more <Image src={assets.arrow} width={12} alt='' className='ml-2'/>

        </div>
        </Link>
      </div>
    </div>
  )
}

export default BlogCard