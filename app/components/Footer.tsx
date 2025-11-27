import Image from 'next/image'
import React from 'react'
import { assets } from '@/public/assets'

const Footer = () => {
  return (
    <div className='bg-black w-full flex justify-around items-center gap-2 p-5'>
        <Image src={assets.logo_light} alt='' width={120}/>
        <p className='text-sm text-white'>All rights reserved! Copyright @Blogger</p>
        <div className='flex justify-center items-center gap-2'>
            <button><Image src={assets.facebook_icon} alt='' width={50} className='cursor-pointer'/></button>
            <button><Image src={assets.twitter_icon} alt='' width={50} className='cursor-pointer'/></button>
            <button><Image src={assets.googleplus_icon} alt='' width={50} className='cursor-pointer'/></button>

        </div>

    </div>
  )
}

export default Footer