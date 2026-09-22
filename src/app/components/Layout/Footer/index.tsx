'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { footerlinks } from '@/app/types/footerlinks'

const footer = () => {
  // fetch data

  const [footerlinks, setFooterLinks] = useState<footerlinks[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/data')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setFooterLinks(data.FooterLinksData)
      } catch (error) {
        console.error('Error fetching services:', error)
      }
    }
    fetchData()
  }, [])

  return (
    <div className='bg-black' id='first-section'>
      <div className='container mx-auto max-w-7xl pt-24 pb-16 px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 gap-y-10 gap-x-12 lg:grid-cols-12'>
          {/* COLUMN-1: BRAND */}
          <div className='col-span-12 lg:col-span-5'>
            <h4 className='text-white text-3xl font-extrabold leading-9 mb-4'>
              AKCatalyst
            </h4>
            <p className='text-slate-400 text-sm max-w-sm mb-6 leading-relaxed'>
              Enterprise software engineering, custom cloud platforms, mobile application development, and technical architecture advisory.
            </p>
            <div className='flex items-center gap-4'>
              <div className='footer-icons'>
                <Link href='https://facebook.com'>
                  <Image
                    src={'/images/footer/vec.svg'}
                    alt='facebook'
                    width={15}
                    height={20}
                  />
                </Link>
              </div>
              <div className='footer-icons'>
                <Link
                  href='https://www.linkedin.com/company/akcatalyst-software-private-limited'
                  target='_blank'>
                  <Image
                    src={'/images/wework/linkedin.svg'}
                    alt='linkedin'
                    width={25}
                    height={20}
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* COLUMN-2: REAL NAVIGATION LINKS */}
          <div className='col-span-12 lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8'>
            {footerlinks.map((item, i) => (
              <div key={i} className='group relative'>
                <p className='text-white text-lg font-bold mb-6 tracking-wide'>
                  {item.section}
                </p>
                <ul className='space-y-3.5'>
                  {item.links.map((link, j) => (
                    <li key={j}>
                      <Link
                        href={`${link.href}`}
                        className='text-slate-400 text-sm font-medium hover:text-white transition-colors duration-200'>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* All Rights Reserved */}
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='pt-6 pb-8 border-t border-white/15'>
          <div className='flex flex-col sm:flex-row items-center justify-between gap-4'>
            <div>
              <p className='text-slate-400 text-sm text-center sm:text-left'>
                © {new Date().getFullYear()} AKCatalyst Software Private Limited. All Rights Reserved.
              </p>
            </div>
            <div className='flex items-center gap-6'>
              <Link href='/'>
                <span className='text-sm text-slate-400 hover:text-white transition-colors'>
                  Privacy policy
                </span>
              </Link>
              <Link href='/'>
                <span className='text-sm text-slate-400 hover:text-white transition-colors'>
                  Terms & conditions
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default footer
