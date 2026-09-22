'use client'
import React from 'react'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Slider from 'react-slick'
import Link from 'next/link'

const projects = [
  {
    name: 'Indian Space Hub',
    tags: ['Space Tech', 'Mobile App'],
    description: 'Space exploration, live launch tracking, and space science education platform connecting students, researchers, and astronomy enthusiasts.',
    tech: ['Mobile App', 'Flutter', 'Cloud APIs', 'Android'],
    url: 'https://indianspacehub.com/app',
    image: '/images/projects/indianspacehub.png'
  },
  {
    name: 'Filmik',
    tags: ['Media', 'SaaS'],
    description: 'Media and hiring platform with resumable multipart uploads, pre-signed URLs, RBAC, JWT/OTP auth and optimised multi-tenant architecture.',
    tech: ['Rails', 'React', 'AWS S3', 'Docker'],
    url: 'https://filmik.io',
    image: 'https://raw.githubusercontent.com/KapilDevPal/portfolio/main/Filmikio.png'
  },
  {
    name: 'BestClass',
    tags: ['Education', 'Marketplace'],
    description: 'Education marketplace with QuickBooks invoice & sales receipt integrations, validation improvements and optimised user workflows.',
    tech: ['Ruby on Rails', 'React', 'QuickBooks'],
    url: 'https://www.bestclass.us',
    image: 'https://raw.githubusercontent.com/Rahul123-Rm/Rahul-portfolio/main/bestclass.png'
  },
  {
    name: 'SmartPath',
    tags: ['Business', 'Automation'],
    description: 'Business automation with pricing and fee management, admin reporting dashboards and reliable background job workflows.',
    tech: ['Ruby on Rails', 'ActiveAdmin', 'Sidekiq'],
    url: 'https://smartpath.co',
    image: 'https://raw.githubusercontent.com/KapilDevPal/portfolio/main/Smartpath.png'
  },
  {
    name: 'GigHealth',
    tags: ['Healthcare', 'Staffing'],
    description: 'Healthcare staffing platform connecting professionals with travel, local and per diem opportunities, with dedicated hiring partner workflows.',
    tech: ['Job Discovery', 'Staffing', 'Web App'],
    url: 'https://gighealth.com',
    image: 'https://raw.githubusercontent.com/KapilDevPal/portfolio/main/gighealthcare.png'
  },
  {
    name: 'UseNami',
    tags: ['SaaS', 'Marketplace'],
    description: 'Marketplace with real-time buyer–seller communication, deal-stage workflows and transaction management using ActionCable.',
    tech: ['Ruby on Rails', 'PostgreSQL', 'ActionCable'],
    url: 'https://usenami.com',
    image: 'https://raw.githubusercontent.com/KapilDevPal/portfolio/main/usenami.png'
  },
  {
    name: 'EduTap',
    tags: ['Education', 'WordPress'],
    description: 'Education-focused website with clean learning experience, responsive content presentation and production-ready web delivery.',
    tech: ['WordPress', 'Education', 'Responsive'],
    url: 'https://edutap.in',
    image: 'https://raw.githubusercontent.com/Rahul123-Rm/Rahul-portfolio/main/edutap.png'
  },
  {
    name: 'GuardVio',
    tags: ['Extension', 'Wellbeing'],
    description: 'Adult-content filtering Chrome extension with Safe Search, Panic Mode and progress tracking for intentional browsing habits.',
    tech: ['Chrome Extension', 'Content Filter'],
    url: 'https://guardvio.com',
    image: 'https://raw.githubusercontent.com/KapilDevPal/portfolio/main/guardvio.png'
  },
  {
    name: 'Hanuman Chalisa App',
    tags: ['Devotional', 'Android App'],
    description: 'Devotional Android application featuring Hanuman Chalisa with audio recitation, multi-language lyrics, interactive reading modes and offline accessibility.',
    tech: ['Android App', 'Flutter', 'Kotlin', 'Google Play'],
    url: 'https://play.google.com/store/apps/details?id=com.kapildevpal.hanuman_chalisa',
    image: '/images/projects/hanuman_chalisa.png'
  }
]

const settings = {
  dots: false,
  infinite: true,
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: false,
  autoplay: true,
  speed: 4000,
  autoplaySpeed: 2000,
  cssEase: 'linear',
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
      },
    },
    {
      breakpoint: 800,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
      },
    },
  ],
}

const Projects = () => {
  return (
    <section id="Projects" className="py-16 bg-white dark:bg-darkmode overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-primary">Featured Projects</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-black dark:text-white">Our Recent Work</h2>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pb-10">
        <Slider {...settings}>
          {projects.map((item, i) => (
            <div key={i} className="px-3">
              <div className="relative h-[480px] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group border border-gray-200 dark:border-gray-800">
                {/* Full Card Image Background */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Dark Gradient Backdrop Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-slate-900/30 opacity-90 group-hover:opacity-95 transition-opacity duration-300" />

                {/* Top Tags */}
                <div className="absolute top-5 left-5 right-5 flex justify-between items-center z-10">
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag, tIndex) => (
                      <span
                        key={tIndex}
                        className="rounded-full bg-primary/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-white shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Content Overlayed on Top of Image */}
                <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-end text-white">
                  <h3 className="text-2xl font-extrabold text-white tracking-tight drop-shadow-md group-hover:text-primary transition-colors duration-300">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-200/90 leading-relaxed line-clamp-3 font-normal drop-shadow-sm">
                    {item.description}
                  </p>

                  {/* Tech stack badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tech.map((techItem, techIndex) => (
                      <span
                        key={techIndex}
                        className="rounded-md bg-white/15 backdrop-blur-md px-2.5 py-1 text-xs font-medium text-white border border-white/10"
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>

                  {/* CTA Link */}
                  <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between">
                    <Link
                      href={item.url}
                      target="_blank"
                      className="inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:text-white transition-colors duration-300"
                    >
                      <span>View Project</span>
                      <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">&rarr;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  )
}

export default Projects
