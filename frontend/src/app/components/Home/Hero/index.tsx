'use client'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Icon } from '@iconify/react/dist/iconify.js'

const Hero = () => {
  const leftAnimation = {
    initial: { x: '-100%', opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: '-100%', opacity: 0 },
    transition: { duration: 0.6 },
  }

  const rightAnimation = {
    initial: { x: '100%', opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: '100%', opacity: 0 },
    transition: { duration: 0.6 },
  }

  return (
    <section className='relative overflow-hidden z-1'>
      <div className='container mx-auto pt-24 max-w-7xl px-4'>
        <div className='grid grid-cols-12 justify-center items-center'>
          <div className='col-span-12 xl:col-span-5 lg:col-span-6 md:col-span-12 sm:col-span-12'>
            <div className='py-2 px-5 bg-primary/15 rounded-full w-fit'>
              <p className='text-primary text-lg font-bold'>DESIGN AGENCY</p>
            </div>
            <h1>
              Dedicated to bring your ideas to life.
            </h1>
            <Link href='/contact?inquiry_type=Web%20Development'>
              <button className='bg-primary text-white text-xl font-semibold py-5 px-12 rounded-full hover:bg-darkmode hover:cursor-pointer mt-10'>
                Book a free website demo
              </button>
            </Link>
          </div>
          <div className='col-span-12 xl:col-span-7 lg:col-span-6 mt-8 lg:mt-0'>
            <Image
              src='/images/hero/mainpage.png'
              alt='AK Catalyst Main Showcase'
              width={724}
              height={543}
              priority
              className='w-full h-auto object-contain rounded-2xl shadow-xl'
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
