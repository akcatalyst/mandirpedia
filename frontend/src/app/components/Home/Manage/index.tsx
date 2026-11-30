'use client'
import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

interface ConsultationTrack {
  id: string
  heading: string
  badge: string
  isPopular?: boolean
  duration: string
  description: string
  features: string[]
}

const tracks: ConsultationTrack[] = [
  {
    id: 'website-demo',
    heading: 'Website Design & Development Demo',
    badge: 'For Businesses Ready to Grow',
    duration: '45-Min 1-on-1 Consultation',
    description:
      'See how a professional, fast, lead-focused website can represent your company and turn visitors into enquiries.',
    features: [
      'Review of your current website or online presence',
      'Homepage, pages, and conversion-plan recommendations',
      'Design, content, SEO, and performance guidance',
      'Clear estimate, delivery timeline, and next steps',
      'A live demo relevant to your company',
    ],
  },
  {
    id: 'audit',
    heading: 'Architecture & Scaling Audit',
    badge: 'Most Popular',
    isPopular: true,
    duration: '60-Min In-Depth Deep Dive',
    description:
      'Have an existing product with latency, bugs, or scaling pains? We audit your system architecture and diagnose exact bottlenecks.',
    features: [
      'Database queries & performance bottleneck diagnosis',
      'Containerization & cloud deployment (Docker, Kamal, AWS)',
      'Security, authentication & API resiliency review',
      'Refactoring vs. rebuilding trade-off analysis',
      'Actionable technical audit blueprint to keep',
    ],
  },
  {
    id: 'enterprise',
    heading: 'Enterprise Scope Review',
    badge: 'Complex Systems & Scale',
    duration: 'Comprehensive Scope Session',
    description:
      'For organizations modernizing legacy platforms, multi-service enterprise architectures, or custom ERP/workflow software.',
    features: [
      'Legacy migration & modernization strategy',
      'Complex multi-service API & database architecture',
      'Data security, compliance & system audit readiness',
      'Engineering bandwidth & phased milestone planning',
      'Unbiased strategic advice — real direction first',
    ],
  },
]

const Manage = () => {
  const router = useRouter()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTrack, setSelectedTrack] = useState<string>('MVP & Product Scoping')
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    requirements: '',
  })

  const openModal = (trackName: string) => {
    const inquiryType = trackName.includes('Website') ? 'Web Development' : 'IT Consulting'
    router.push(`/contact?inquiry_type=${encodeURIComponent(inquiryType)}`)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id='services-section' className='py-20 relative overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-white'>
      <div className='container mx-auto max-w-7xl px-4'>
        {/* Top Header Badge */}
        <div className='flex flex-col items-center text-center'>
          <div className='inline-flex items-center gap-2 py-2 px-5 bg-primary/10 border border-primary/20 rounded-full mb-4 shadow-xs'>
            <span className='w-2.5 h-2.5 rounded-full bg-primary animate-pulse'></span>
            <span className='text-primary text-sm font-bold tracking-wider uppercase'>
              Free Website Demo & Consultation
            </span>
          </div>

          <h2 className='text-3xl md:text-5xl font-extrabold max-w-4xl text-slate-900 tracking-tight leading-tight'>
            Need a Website for Your Company? Let’s Plan and Build It Together.
          </h2>

          <p className='text-darkgrey text-base md:text-xl max-w-3xl mx-auto mt-5 leading-relaxed'>
            Book a free demo to see how AKCATALYST SOFTWARE PRIVATE LIMITED can design, build, and launch a fast, professional website for your business. We’ll understand your goals, show relevant work, and give you a clear delivery plan.
          </p>
        </div>

        {/* 4 Core Value Guarantees */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14 mb-16'>
          <div className='flex items-center gap-3 p-4 rounded-2xl bg-white border border-border shadow-xs'>
            <div className='w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0'>
              <Image src='/images/manage/right.svg' alt='check' width={18} height={14} />
            </div>
            <div>
              <p className='font-bold text-slate-900 text-sm'>100% Free Forever</p>
              <p className='text-xs text-slate-500'>Zero cost, zero obligation</p>
            </div>
          </div>

          <div className='flex items-center gap-3 p-4 rounded-2xl bg-white border border-border shadow-xs'>
            <div className='w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0'>
              <Image src='/images/manage/right.svg' alt='check' width={18} height={14} />
            </div>
            <div>
              <p className='font-bold text-slate-900 text-sm'>Real Technical Advice</p>
              <p className='text-xs text-slate-500'>No sales pitch, pure engineering</p>
            </div>
          </div>

          <div className='flex items-center gap-3 p-4 rounded-2xl bg-white border border-border shadow-xs'>
            <div className='w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0'>
              <Image src='/images/manage/right.svg' alt='check' width={18} height={14} />
            </div>
            <div>
              <p className='font-bold text-slate-900 text-sm'>Full Technical Scope</p>
              <p className='text-xs text-slate-500'>Architecture, stacks, & feasibility</p>
            </div>
          </div>

          <div className='flex items-center gap-3 p-4 rounded-2xl bg-white border border-border shadow-xs'>
            <div className='w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0'>
              <Image src='/images/manage/right.svg' alt='check' width={18} height={14} />
            </div>
            <div>
              <p className='font-bold text-slate-900 text-sm'>Blueprint You Can Keep</p>
              <p className='text-xs text-slate-500'>Take your plan wherever you build</p>
            </div>
          </div>
        </div>

        {/* 3 Consultation Tracks */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
          {tracks.map((track) => (
            <div
              key={track.id}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-xl ${
                track.isPopular
                  ? 'bg-white border-2 border-primary shadow-lg ring-4 ring-primary/10'
                  : 'bg-white border border-border shadow-manage-shadow'
              }`}>
              {track.isPopular && (
                <div className='absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-md'>
                  Most Recommended
                </div>
              )}

              <div>
                <div className='inline-block px-3 py-1 bg-slate-100 rounded-full text-xs font-semibold text-slate-700 mb-4'>
                  {track.badge}
                </div>

                <h3 className='text-2xl font-bold text-slate-900 mb-2'>
                  {track.heading}
                </h3>

                <p className='text-sm text-slate-500 mb-6'>
                  {track.description}
                </p>

                {/* Price Display: $0 / Free Consultation */}
                <div className='border-y border-slate-100 py-5 mb-6 text-center bg-slate-50/70 rounded-2xl'>
                  <div className='flex items-baseline justify-center gap-2'>
                    <span className='text-4xl md:text-5xl font-extrabold text-slate-900'>$0</span>
                    <span className='text-sm font-bold text-primary uppercase tracking-wide'>
                      Free Session
                    </span>
                  </div>
                  <p className='text-xs font-medium text-slate-500 mt-1'>
                    {track.duration}
                  </p>
                </div>

                {/* What We Discuss */}
                <p className='text-xs font-bold uppercase tracking-wider text-slate-400 mb-4'>
                  What we discuss in your scope:
                </p>

                <div className='space-y-3.5 mb-8'>
                  {track.features.map((feature, idx) => (
                    <div key={idx} className='flex items-start gap-3'>
                      <div className='w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5'>
                        <Image
                          src='/images/manage/right.svg'
                          alt='bullet'
                          width={12}
                          height={10}
                        />
                      </div>
                      <p className='text-sm font-medium text-slate-700 leading-snug'>
                        {feature}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div>
                <button
                  onClick={() => openModal(track.heading)}
                  className={`w-full py-4 px-6 rounded-full font-bold text-sm transition-all duration-300 shadow-xs cursor-pointer ${
                    track.isPopular
                      ? 'bg-primary text-white hover:bg-darkmode hover:shadow-primary/30'
                      : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
                  }`}>
                  Book Free Demo
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Why We Do This For Free Banner */}
        <div className='mt-16 rounded-3xl bg-slate-900 text-white p-8 md:p-12 relative overflow-hidden shadow-2xl'>
          <div className='absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-primary/20 blur-3xl pointer-events-none'></div>
          <div className='relative z-1 max-w-4xl'>
            <div className='inline-block px-3.5 py-1 bg-white/10 rounded-full text-xs font-semibold tracking-wide uppercase text-primary mb-4'>
              Our Philosophy
            </div>
            <h3 className='text-2xl md:text-3xl font-bold mb-4 text-white'>
              Why do we offer technical scoping completely free?
            </h3>
            <p className='text-slate-300 text-base md:text-lg leading-relaxed mb-6'>
              Great software begins with sound technical decisions before a single line of code is written. We have seen too many founders and teams waste precious months and budget on bloated tech stacks or deceptive sales pitches. We want to give you realistic, actionable engineering clarity upfront. If you choose to partner with us later, we’d love that. If not, you still walk away with a solid architecture roadmap at zero cost.
            </p>
            <div className='flex flex-wrap items-center gap-4'>
              <button
                onClick={() => openModal('General Technical Scope Consultation')}
                className='bg-primary text-white font-bold py-3.5 px-8 rounded-full hover:bg-white hover:text-slate-900 transition-all duration-300 text-sm cursor-pointer'>
                Book Your Website Demo
              </button>
              <a
                href='mailto:founders@akcatalyst.com?subject=Free Technical Scope Consultation'
                className='text-slate-300 hover:text-white text-sm font-semibold underline underline-offset-4 transition-colors'>
                Or email us directly at founders@akcatalyst.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Consultation Request Modal */}
      {isModalOpen && (
        <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn'>
          <div className='relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 md:p-8 border border-slate-100 max-h-[90vh] overflow-y-auto'>
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className='absolute top-5 right-5 text-slate-400 hover:text-slate-700 w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer text-xl'>
              &times;
            </button>

            {submitted ? (
              <div className='text-center py-8'>
                <div className='w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold'>
                  ✓
                </div>
                <h3 className='text-2xl font-bold text-slate-900 mb-2'>
                  Consultation Request Received!
                </h3>
                <p className='text-slate-600 text-sm max-w-sm mx-auto mb-6'>
                  Thank you! Our technical lead will review your project requirements and get in touch within 24 hours to schedule your free session.
                </p>
                <div className='flex flex-col gap-3'>
                  <a
                    href={`https://wa.me/?text=Hi%20AK%20Catalyst,%20I%20requested%20a%20Free%20Technical%20Consultation%20for%20${encodeURIComponent(selectedTrack)}`}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='w-full py-3.5 px-6 rounded-full bg-[#25D366] text-white font-bold text-sm text-center hover:opacity-90 transition-opacity'>
                    Fast-Track via WhatsApp
                  </a>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className='w-full py-3 px-6 rounded-full bg-slate-100 text-slate-700 font-semibold text-sm hover:bg-slate-200 transition-colors cursor-pointer'>
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className='mb-6'>
                  <div className='inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase mb-2'>
                    Free 1-on-1 Advisory Session
                  </div>
                  <h3 className='text-2xl font-bold text-slate-900'>
                    Book Your Free Consultation
                  </h3>
                  <p className='text-xs text-slate-500 mt-1'>
                    Selected Track: <span className='font-bold text-primary'>{selectedTrack}</span>
                  </p>
                </div>

                <form onSubmit={handleSubmit} className='space-y-4'>
                  <div>
                    <label className='block text-xs font-bold uppercase text-slate-700 mb-1'>
                      Your Name *
                    </label>
                    <input
                      type='text'
                      required
                      placeholder='e.g. Alex Morgan'
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className='w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-hidden focus:border-primary text-sm'
                    />
                  </div>

                  <div>
                    <label className='block text-xs font-bold uppercase text-slate-700 mb-1'>
                      Work Email *
                    </label>
                    <input
                      type='email'
                      required
                      placeholder='alex@company.com'
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className='w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-hidden focus:border-primary text-sm'
                    />
                  </div>

                  <div>
                    <label className='block text-xs font-bold uppercase text-slate-700 mb-1'>
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type='tel'
                      placeholder='+1 (555) 000-0000 or WhatsApp number'
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className='w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-hidden focus:border-primary text-sm'
                    />
                  </div>

                  <div>
                    <label className='block text-xs font-bold uppercase text-slate-700 mb-1'>
                      Tell Us What You Require / Technical Questions *
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder='Describe your idea, requirements, or what tech stack questions you have. We will review and prepare for our discussion.'
                      value={formData.requirements}
                      onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                      className='w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-hidden focus:border-primary text-sm resize-none'></textarea>
                  </div>

                  <p className='text-xs text-slate-400'>
                    🔒 100% confidential. No spam, no sales pressure. Just honest advice.
                  </p>

                  <button
                    type='submit'
                    className='w-full py-4 px-6 rounded-full bg-primary text-white font-bold text-sm hover:bg-darkmode transition-all duration-300 shadow-md cursor-pointer mt-2'>
                    Submit & Schedule Free Call
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

export default Manage
