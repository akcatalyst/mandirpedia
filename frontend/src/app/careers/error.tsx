'use client'

export default function CareersError({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 pt-24">
      <div className="max-w-lg text-center">
        <h1 className="text-3xl font-bold text-slate-950">Careers could not be loaded</h1>
        <p className="mt-3 text-slate-600">Please try again in a moment.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 h-11 bg-primary px-5 font-bold text-white hover:bg-deep-slate"
        >
          Try again
        </button>
      </div>
    </main>
  )
}
