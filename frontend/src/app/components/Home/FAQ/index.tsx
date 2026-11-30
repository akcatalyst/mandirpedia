'use client'
import React from 'react'
import { Icon } from '@iconify/react'
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/react'

const faqItems = [
  {
    question: 'What software development services does AKCATALYST SOFTWARE PRIVATE LIMITED offer?',
    answer:
      'AKCATALYST SOFTWARE PRIVATE LIMITED provides end-to-end custom software development, including full-stack web apps, SaaS product engineering, mobile app development, Shopify e-commerce storefronts, WordPress LMS & CMS solutions, API integrations, and Technical SEO.'
  },
  {
    question: 'What technology stack do you specialize in?',
    answer:
      'Our team is experienced in Ruby on Rails, Next.js, React, TypeScript, Python, Node.js, PostgreSQL, AWS, Docker, Kubernetes, WordPress, and Shopify.'
  },
  {
    question: 'Do you provide custom WordPress and Shopify solutions?',
    answer:
      'Yes. We design and develop bespoke Shopify themes, custom e-commerce workflows, payment gateway integrations, as well as production-ready WordPress LMS and corporate platforms optimized for conversion.'
  },
  {
    question: 'How do you approach Technical SEO and performance optimization?',
    answer:
      'We optimize Core Web Vitals, implement structured schema data, enhance page speed, fix indexation issues, and execute keyword targeting strategies to boost search visibility and organic traffic.'
  },
  {
    question: 'How can I discuss my project requirements with AKCATALYST SOFTWARE PRIVATE LIMITED?',
    answer:
      'You can reach us through our contact form or connect with us on LinkedIn. We schedule a discovery call to understand your project scope, technical requirements, timeline, and cost estimates.'
  }
]

const FAQ = () => {
  return (
    <section
      id='FAQ'
      className='relative py-1 bg-cover bg-center overflow-hidden dark:bg-darkmode'>
      <div className='container mx-auto max-w-7xl px-4'>
        <div className='relative rounded-2xl py-24 bg-faq-bg bg-no-repeat bg-cover bg-primary'>
          <p className='text-lg font-normal text-white text-center mb-6 uppercase tracking-widest'>FAQ</p>
          <h2 className='text-white text-center max-w-3xl mx-auto text-3xl md:text-4xl font-extrabold'>
            Frequently Asked Questions
          </h2>
          <div className='w-full px-4 pt-16'>
            {faqItems.map((item, index) => (
              <div key={index} className='mx-auto w-full max-w-5xl rounded-2xl p-6 md:p-8 bg-white mb-5 shadow-sm'>
                <Disclosure>
                  {({ open }) => (
                    <div>
                      <DisclosureButton className='flex w-full justify-between items-center text-left text-xl md:text-2xl font-bold focus:outline-none hover:cursor-pointer'>
                        <span className='text-black'>{item.question}</span>
                        <div
                          className={`h-6 w-6 transform transition-transform duration-300 ${
                            open ? 'rotate-180' : ''
                          }`}>
                          <Icon icon='lucide:chevron-up' width='24' height='24' className='text-primary' />
                        </div>
                      </DisclosureButton>
                      <DisclosurePanel className='text-base text-black/70 font-normal text-left pt-4 mt-4 border-t border-gray-200 leading-relaxed'>
                        <div>{item.answer}</div>
                      </DisclosurePanel>
                    </div>
                  )}
                </Disclosure>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
