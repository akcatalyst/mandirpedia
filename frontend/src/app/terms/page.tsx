import Navbar from "@/app/components/MandirpediaHome/components/Navbar";
import Footer from "@/app/components/MandirpediaHome/components/Footer";
import styles from "@/app/components/MandirpediaHome/MandirpediaHome.module.css";

export default function TermsAndConditionsPage() {
  return (
    <div className={`${styles.shell} ${styles.detailPage} min-h-screen`}>
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-6 md:p-10 prose-devotional text-[15px] text-yellow-100/90 leading-relaxed font-sans">
          <h1 className="font-heading text-3xl font-bold text-yellow-400 mb-2">Terms and Conditions</h1>
          <p className="text-yellow-600/70 text-xs mb-8 uppercase tracking-widest font-heading">Effective Date: October 1, 2026</p>

          <p className="mb-4">
            Welcome to Mandirpedia.com (“Mandirpedia”, “we”, “us”, or “our”). These Terms and Conditions govern your access to and use of the Mandirpedia website, including its content, tools, features, and services.
          </p>
          <p className="mb-8">
            By accessing or using Mandirpedia.com, you agree to these Terms and Conditions. If you do not agree with any part of these terms, please discontinue use of the website.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">1. About Mandirpedia</h2>
          <p className="mb-4">
            Mandirpedia is an informational website providing content related to Hindu traditions, Panchang, Choghadiya, Tithi, Nakshatra, festivals, Hindu calendars, Muhurat, Rashifal, temples, devotional topics, and related cultural and religious information.
          </p>
          <p className="mb-8">
            The information available on Mandirpedia is intended primarily for general informational and educational purposes.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">2. Use of the Website</h2>
          <p className="mb-2">You may use Mandirpedia for lawful personal and informational purposes. You agree not to:</p>
          <ul className="list-disc list-inside mb-4 text-yellow-200/80 space-y-1 ml-2">
            <li>Use the website for any unlawful purpose.</li>
            <li>Attempt to gain unauthorized access to the website or its systems.</li>
            <li>Interfere with the security or operation of the website.</li>
            <li>Copy, reproduce, modify, distribute, or commercially exploit website content without permission.</li>
            <li>Use automated systems, bots, crawlers, or scraping tools in a manner that places unreasonable load on the website.</li>
            <li>Attempt to introduce viruses, malware, malicious code, or other harmful material.</li>
            <li>Misrepresent Mandirpedia or imply an unauthorized association with Mandirpedia.</li>
            <li>Use information from the website in a manner that violates applicable laws.</li>
          </ul>
          <p className="mb-8">We reserve the right to restrict or terminate access to the website where we reasonably believe these terms have been violated.</p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">3. Panchang and Astrological Information</h2>
          <p className="mb-2">Mandirpedia may provide information including:</p>
          <ul className="list-disc list-inside mb-4 text-yellow-200/80 space-y-1 ml-2 grid grid-cols-2">
            <li>Tithi, Nakshatra, Yoga, Karana</li>
            <li>Choghadiya, Rahu Kaal, Yamaganda, Gulika</li>
            <li>Sunrise and sunset</li>
            <li>Hindu festivals</li>
            <li>Shubh Muhurat</li>
            <li>Rashifal</li>
            <li>Vedic astrology-related information</li>
            <li>Hindu calendar information</li>
          </ul>
          <p className="mb-4">
            Panchang and related calculations may depend on factors such as location, date, time zone, astronomical calculations, and the calculation method used. Although we make reasonable efforts to provide useful and accurate information, Mandirpedia does not guarantee that every calculation, timing, prediction, or religious reference will always be complete, current, or error-free.
          </p>
          <p className="mb-8">
            Users should independently verify important dates, Muhurat, religious observances, and other time-sensitive information with an appropriate local source, Panchang, temple, priest, or qualified practitioner where necessary.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">4. Informational Disclaimer</h2>
          <p className="mb-4">
            The content published on Mandirpedia is not intended to constitute professional, legal, financial, medical, or other professional advice. Astrological, spiritual, religious, and devotional content should be understood as informational or traditional material and should not be treated as a guarantee of future events or outcomes.
          </p>
          <p className="mb-4">
            Mandirpedia does not guarantee that following any religious practice, Muhurat, ritual, astrological recommendation, or other information published on the website will produce a particular result.
          </p>
          <p className="mb-8">
            Users are responsible for their own decisions and actions based on information obtained from the website.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">5. Accuracy of Information</h2>
          <p className="mb-4">
            We make reasonable efforts to keep the information on Mandirpedia accurate and updated. However, information may contain errors, omissions, outdated information, calculation differences, or changes that have not yet been reflected on the website. Mandirpedia may update, correct, modify, or remove content at any time without prior notice.
          </p>
          <p className="mb-2">We do not guarantee:</p>
          <ul className="list-disc list-inside mb-8 text-yellow-200/80 space-y-1 ml-2">
            <li>The completeness of any information.</li>
            <li>The accuracy of every date or timing.</li>
            <li>That all Panchang calculations will match every regional Panchang.</li>
            <li>That the website will always be available.</li>
            <li>That all information will remain current.</li>
            <li>That the website will be free from errors or interruptions.</li>
          </ul>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">6. Regional and Calculation Differences</h2>
          <p className="mb-4">
            Hindu calendars and Panchang calculations can vary depending on geographic location, traditions, calculation methods, and regional practices. A festival, Tithi, Muhurat, or other religious timing displayed for one city may differ from the timing applicable to another location. Users should select the appropriate location where location-based calculations are available.
          </p>
          <p className="mb-8">
            Mandirpedia is not responsible for differences between its calculations and those published by temples, religious institutions, Panchang providers, astrologers, or other sources.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">7. Intellectual Property</h2>
          <p className="mb-8">
            Unless otherwise stated, the content published on Mandirpedia, including text, graphics, logos, page designs, illustrations, software, and original website material, belongs to Mandirpedia or its respective content owners and is protected by applicable intellectual property laws. You may access and read the content for personal, non-commercial use. You may not reproduce, republish, distribute, or modify our content without explicit permission.
          </p>

          <div className="mt-10 pt-6 border-t border-yellow-900/30 text-sm text-yellow-600/70 text-center">
            <p>Mandirpedia.com</p>
            <p>Operated by Ak Catalyst Software</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
