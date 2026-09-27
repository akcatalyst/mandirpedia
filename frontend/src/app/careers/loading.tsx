export default function CareersLoading() {
  return (
    <main className="min-h-screen bg-white pt-32">
      <div className="mx-auto max-w-7xl animate-pulse px-4">
        <div className="h-12 w-2/3 bg-slate-200" />
        <div className="mt-5 h-5 w-1/2 bg-slate-100" />
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-72 border border-slate-200 bg-slate-50" />
          ))}
        </div>
      </div>
    </main>
  )
}
