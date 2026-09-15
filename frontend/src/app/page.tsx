import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-indigo-900 via-purple-900 to-black text-white selection:bg-fuchsia-500 selection:text-white">
      {/* Navigation */}
      <nav className="w-full p-6 flex justify-between items-center max-w-7xl mx-auto backdrop-blur-md bg-white/5 sticky top-0 z-50 border-b border-white/10 shadow-lg">
        <div className="text-2xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 to-cyan-400">
          Mandirpedia
        </div>
        <div className="flex gap-4">
          <Link
            href="/login"
            className="px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] border border-transparent hover:border-white/20"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="px-6 py-2 rounded-full font-medium text-sm bg-gradient-to-r from-fuchsia-500 to-cyan-500 hover:from-fuchsia-400 hover:to-cyan-400 transition-all duration-300 shadow-[0_0_20px_rgba(217,70,239,0.4)] hover:shadow-[0_0_30px_rgba(217,70,239,0.6)] transform hover:-translate-y-0.5 text-white"
          >
            Sign up
          </Link>
        </div>
      </nav>

      {/* Main Content (Hero Section) */}
      <main className="flex-grow flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-fuchsia-600/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-600/20 rounded-full blur-[100px] -z-10"></div>
        
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight drop-shadow-2xl">
          Welcome to <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-400 animate-gradient-x">
            Mandirpedia
          </span>
        </h1>
        
        <p className="max-w-2xl text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-light">
          Experience the divine heritage. Explore, discover, and connect with 
          thousands of temples around the world through our premium platform.
        </p>
        
        <div className="flex gap-6 flex-col sm:flex-row">
          <button className="px-8 py-4 rounded-2xl bg-white text-purple-900 font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.5)] transform hover:-translate-y-1">
            Get Started Free
          </button>
          <button className="px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 text-white font-bold text-lg hover:bg-white/20 transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.1)] transform hover:-translate-y-1">
            Learn More
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full p-8 border-t border-white/10 backdrop-blur-xl bg-black/40 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Mandirpedia. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-fuchsia-400 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Contact Us</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
