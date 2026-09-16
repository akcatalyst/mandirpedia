import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RashifalSection from "@/components/RashifalSection";

export default function RashifalPage() {
  return (
    <div className="min-h-screen bg-[#0a0704] flex flex-col">
      <Navbar />

      <main className="flex-1 py-10">
        <div className="text-center max-w-3xl mx-auto px-4 mb-8">
          <div className="text-4xl mb-4">🌟</div>
          <h1 className="font-heading text-4xl font-bold text-yellow-400 mb-2">
            Daily Rashifal
          </h1>
          <p className="text-yellow-600/60 font-hindi">
            दैनिक राशिफल
          </p>
        </div>

        <RashifalSection />
      </main>

      <Footer />
    </div>
  );
}
