import { NextResponse } from 'next/server'

import { HeaderItem } from '@/app/types/menu'
import { aboutdata } from '@/app/types/aboutdata'
import { workdata } from '@/app/types/workdata'
import { featureddata } from '@/app/types/featureddata'
import { testimonials } from '@/app/types/testimonials'
import { articles } from '@/app/types/articles'
import { footerlinks } from '@/app/types/footerlinks'

// header nav-links data
const headerData: HeaderItem[] = [
  { label: 'Projects', href: '/projects' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Team', href: '/team' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Blog', href: '/blog' },
  { label: 'Docs', href: '/documentation' },
]

// about data
const Aboutdata: aboutdata[] = [
  {
    heading: 'Web & Enterprise Apps.',
    imgSrc: '/images/aboutus/imgOne.svg',
    paragraph:
      'High-performance web applications, SaaS platforms, API integrations, and scalable cloud architectures built with Ruby on Rails, React, Next.js, and Node.js.',
    link: 'Learn more',
  },
  {
    heading: 'Shopify, WordPress & E-Commerce.',
    imgSrc: '/images/aboutus/imgTwo.svg',
    paragraph:
      'Custom Shopify themes & storefronts, WordPress LMS platforms & business websites, seamless e-commerce integrations, and automated payment gateways.',
    link: 'Learn more',
  },
  {
    heading: 'SEO & Digital Growth.',
    imgSrc: '/images/aboutus/imgThree.svg',
    paragraph:
      'Comprehensive Technical SEO, Core Web Vitals performance optimization, rank tracking, search engine marketing, and digital growth strategy.',
    link: 'Learn more',
  },
]

// work-data
const WorkData: workdata[] = [
  {
    profession: 'Co-founder',
    name: 'John Doe',
    imgSrc: '/images/wework/avatar.svg',
  },
  {
    profession: 'Co-founder',
    name: 'John Doe',
    imgSrc: '/images/wework/avatar3.svg',
  },
  {
    profession: 'Co-founder',
    name: 'John Doe',
    imgSrc: '/images/wework/avatar4.svg',
  },
  {
    profession: 'Co-founder',
    name: 'John Doe',
    imgSrc: '/images/wework/avatar.svg',
  },
  {
    profession: 'Co-founder',
    name: 'John Doe',
    imgSrc: '/images/wework/avatar3.svg',
  },
  {
    profession: 'Co-founder',
    name: 'John Doe',
    imgSrc: '/images/wework/avatar4.svg',
  },
]

// featured data
const FeaturedData: featureddata[] = [
  {
    heading: 'Brand design for a computer brand.',
    imgSrc: '/images/featured/feat1.jpg',
  },
  {
    heading: 'Mobile app 3d wallpaper.',
    imgSrc: '/images/featured/feat2.jpg',
  },
  {
    heading: 'Brand design for a computer brand.',
    imgSrc: '/images/featured/feat1.jpg',
  },
  {
    heading: 'Mobile app 3d wallpaper.',
    imgSrc: '/images/featured/feat2.jpg',
  },
]

// free technical consultation & scoping tracks
const PlansData = [
  {
    heading: 'MVP & Product Scoping',
    badge: 'For Founders & Startups',
    price: {
      monthly: 0,
      yearly: 0,
    },
    user: '100% Free • 45-Min Session',
    description:
      'Perfect for founders validating a new concept, defining core feature boundaries, and picking the right technical foundation.',
    features: {
      scope: 'Detailed Requirements & MVP Scope Trimming',
      stack: 'Tech Stack & Framework Recommendations (Web, App, DB)',
      cost: 'Realistic Cloud, API & Infrastructure Cost Breakdown',
      timeline: 'Time-to-Market Milestones & Architecture Roadmap',
      advice: 'Pure Engineering Guidance — Zero Pressure to Hire Us',
    },
  },
  {
    heading: 'Architecture & Scaling Audit',
    badge: 'Most Popular',
    price: {
      monthly: 0,
      yearly: 0,
    },
    user: '100% Free • 60-Min Deep Dive',
    description:
      'For growing businesses and live systems facing performance bottlenecks, database latency, or high hosting expenses.',
    features: {
      bottlenecks: 'Codebase, Database Query & Performance Diagnosis',
      infrastructure: 'Docker, Containerization & Cloud Deployment Strategy',
      security: 'Security, Authentication & Payment Gateway Review',
      scaling: 'Scalability Roadmap: Microservices vs Modular Monolith',
      blueprint: 'Actionable Technical Audit Blueprint to Keep',
    },
  },
  {
    heading: 'Enterprise & System Modernization',
    badge: 'For Complex Systems',
    price: {
      monthly: 0,
      yearly: 0,
    },
    user: '100% Free • Comprehensive Review',
    description:
      'For organizations modernizing legacy platforms, multi-service enterprise architectures, or custom ERP/workflow software.',
    features: {
      legacy: 'Legacy Code Migration & Tech Modernization Strategy',
      integration: 'Complex Third-Party API & Multi-System Integrations',
      compliance: 'Data Security, Compliance & System Audit Prep',
      planning: 'Engineering Bandwidth & Phased Execution Planning',
      advisory: 'Unbiased Strategic Advice — Real Direction First',
    },
  },
]

// testimonial data
const TestimonialsData: testimonials[] = [
  {
    name: 'Robert Fox',
    profession: 'CEO, Parkview Int.Ltd',
    comment:
      'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour',
    imgSrc: '/images/testimonial/user1.svg',
    rating: 5,
  },
  {
    name: 'Leslie Alexander',
    profession: 'CEO, Parkview Int.Ltd',
    comment:
      'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour',
    imgSrc: '/images/testimonial/user2.svg',
    rating: 4,
  },
  {
    name: 'Cody Fisher',
    profession: 'CEO, Parkview Int.Ltd',
    comment:
      'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour',
    imgSrc: '/images/testimonial/user3.svg',
    rating: 4,
  },
  {
    name: 'Robert Fox',
    profession: 'CEO, Parkview Int.Ltd',
    comment:
      'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour',
    imgSrc: '/images/testimonial/user1.svg',
    rating: 4,
  },
  {
    name: 'Leslie Alexander',
    profession: 'CEO, Parkview Int.Ltd',
    comment:
      'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour',
    imgSrc: '/images/testimonial/user2.svg',
    rating: 4,
  },
  {
    name: 'Cody Fisher',
    profession: 'CEO, Parkview Int.Ltd',
    comment:
      'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour',
    imgSrc: '/images/testimonial/user3.svg',
    rating: 4,
  },
]

// artical data
const ArticlesData: articles[] = [
  {
    time: '5 min',
    heading: 'We Launch Delia',
    heading2: 'Webflow this Week!',
    name: 'Published on Startupon',
    date: 'february 19, 2025',
    imgSrc: '/images/articles/article.png',
  },
  {
    time: '5 min',
    heading: 'We Launch Delia',
    heading2: 'Webflow this Week!',
    name: 'Published on Startupon',
    date: 'february 19, 2025',
    imgSrc: '/images/articles/article2.png',
  },
  {
    time: '5 min',
    heading: 'We Launch Delia',
    heading2: 'Webflow this Week!',
    name: 'Published on Startupon',
    date: 'february 19, 2025',
    imgSrc: '/images/articles/article3.png',
  },
  {
    time: '5 min',
    heading: 'We Launch Delia',
    heading2: 'Webflow this Week!',
    name: 'Published on Startupon',
    date: 'february 19, 2025',
    imgSrc: '/images/articles/article.png',
  },
  {
    time: '5 min',
    heading: 'We Launch Delia',
    heading2: 'Webflow this Week!',
    name: 'Published on Startupon',
    date: 'february 19, 2025',
    imgSrc: '/images/articles/article2.png',
  },
  {
    time: '5 min',
    heading: 'We Launch Delia',
    heading2: 'Webflow this Week!',
    name: 'Published on Startupon',
    date: 'february 19, 2025',
    imgSrc: '/images/articles/article3.png',
  },
]

// footer links data
const FooterLinksData: footerlinks[] = [
  {
    section: 'Company',
    links: [
      { label: 'About Us', href: '#About' },
      { label: 'Our Projects', href: '#Projects' },
      { label: 'Technologies', href: '#technologies' },
      { label: 'Free Consultation', href: '#services-section' },
    ],
  },
  {
    section: 'Services',
    links: [
      { label: 'Web & Enterprise Apps', href: '#About' },
      { label: 'Shopify & E-Commerce', href: '#About' },
      { label: 'Mobile App Development', href: '#Projects' },
      { label: 'SEO & Digital Growth', href: '#technologies' },
    ],
  },
  {
    section: 'Contact',
    links: [
      { label: 'founders@akcatalyst.com', href: 'mailto:founders@akcatalyst.com' },
      { label: '+91 97818 63239', href: 'tel:+919781863239' },
      { label: '+91 82642 16929', href: 'tel:+918264216929' },
      { label: 'Book Advisory Session', href: '#services-section' },
      { label: 'LinkedIn Profile', href: 'https://www.linkedin.com/company/akcatalyst-software-private-limited/?viewAsMember=true' },
    ],
  },
]

export const GET = () => {
  return NextResponse.json({
    headerData,
    Aboutdata,
    WorkData,
    FeaturedData,
    PlansData,
    TestimonialsData,
    ArticlesData,
    FooterLinksData,
  })
}
