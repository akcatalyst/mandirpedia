import Navbar from "@/app/components/MandirpediaHome/components/Navbar";
import Footer from "@/app/components/MandirpediaHome/components/Footer";
import styles from "@/app/components/MandirpediaHome/MandirpediaHome.module.css";

export default function AboutUsPage() {
  return (
    <div className={`${styles.shell} ${styles.detailPage} min-h-screen`}>
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-6 md:p-10 prose-devotional text-[15px] text-yellow-100/90 leading-relaxed font-sans">
          <h1 className="font-heading text-3xl font-bold text-yellow-400 mb-4">About Mandirpedia</h1>
          <p className="text-yellow-200/80 mb-8 text-lg font-medium">
            Mandirpedia is a digital destination for Hindu devotional, spiritual, and traditional content. Our goal is simple: to make commonly searched Hindu religious information easier to find, understand, and access in one place.
          </p>

          <p className="mb-8">
            From daily Panchang and Choghadiya to Chalisa, Aarti, Katha, Mantra, Vrat, Hindu festivals, Muhurat, and devotional information, Mandirpedia brings together content that people regularly use in their daily spiritual and religious practices.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">What Is Mandirpedia?</h2>
          <p className="mb-4">
            Mandirpedia is built for people looking for reliable and easy-to-understand information about Hindu traditions, religious practices, festivals, scriptures, devotional prayers, and the Hindu calendar. The platform covers a wide range of topics, including:
          </p>
          <ul className="list-disc list-inside mb-6 text-yellow-200/80 space-y-1 ml-2 grid grid-cols-2">
            <li>Daily Hindu Panchang</li>
            <li>Tithi and Nakshatra</li>
            <li>Choghadiya</li>
            <li>Rahu Kaal & daily timings</li>
            <li>Shubh Muhurat</li>
            <li>Hindu festivals and vrat</li>
            <li>Chalisa, Aarti, Katha</li>
            <li>Mantra and Stotra</li>
            <li>Bhajan & devotional content</li>
            <li>Hindu gods and goddesses</li>
            <li>Temple & pilgrimage info</li>
            <li>Rashifal & astrology</li>
            <li>Hindu calendar & dates</li>
          </ul>
          <p className="mb-8">
            We are building Mandirpedia as a place where users can quickly find devotional and traditional information without having to search across multiple websites.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Our Purpose</h2>
          <p className="mb-4">
            Hindu traditions include thousands of years of stories, prayers, festivals, scriptures, rituals, and cultural practices. Much of this knowledge is passed from one generation to another. At the same time, people increasingly look for this information online, whether they want to read a Chalisa, find today's Panchang, understand a festival, learn about a Vrat, or read the story behind a particular deity.
          </p>
          <p className="mb-8">
            Mandirpedia aims to make this information easier to discover online while keeping the experience simple and accessible. Our focus is on creating useful pages that answer the questions people actually search for.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Panchang and Daily Hindu Information</h2>
          <p className="mb-8">
            One of the important sections of Mandirpedia is the daily Panchang. Users can find information related to the Hindu calendar and daily timings, including Tithi, Nakshatra, Choghadiya, Rahu Kaal, sunrise, sunset, and other Panchang elements. Panchang information can vary based on location and calculation methods. For this reason, Mandirpedia provides location-based information where applicable and aims to make the context of daily timings clear to users.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Chalisa, Aarti, Katha and Mantra</h2>
          <p className="mb-2">Mandirpedia also focuses on devotional content that people read, listen to, recite, or follow as part of their spiritual practices. This includes popular:</p>
          <ul className="list-disc list-inside mb-8 text-yellow-200/80 space-y-2 ml-2">
            <li><strong className="text-yellow-300">Chalisa:</strong> Devotional compositions dedicated to Hindu deities.</li>
            <li><strong className="text-yellow-300">Aarti:</strong> Traditional devotional prayers performed in praise of deities.</li>
            <li><strong className="text-yellow-300">Katha:</strong> Religious stories and traditional narratives associated with Hindu deities, festivals, and observances.</li>
            <li><strong className="text-yellow-300">Mantra and Stotra:</strong> Traditional Sanskrit and devotional verses used in prayer and spiritual practices.</li>
          </ul>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Hindu Festivals and Vrat</h2>
          <p className="mb-4">
            Hindu festivals and Vrat are an important part of India's religious and cultural traditions. Mandirpedia provides information about festivals, Vrat, important dates, religious significance, traditional practices, and associated stories.
          </p>
          <p className="mb-8">
            Depending on the festival, information may include: Festival date, Tithi, Puja timings, Significance, Traditional rituals, Vrat information, Puja Vidhi, Associated Katha, Mantra and Aarti. Festival dates and timings can vary by location, so users should check the information applicable to their city or region.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Respect for Hindu Traditions</h2>
          <p className="mb-8">
            Mandirpedia aims to present Hindu religious and cultural information respectfully. Hinduism includes many traditions, sampradayas, regional customs, scriptures, and interpretations. A particular ritual or practice may therefore differ between regions, communities, temples, and families. Where such differences exist, Mandirpedia aims to provide appropriate context rather than presenting one regional practice as the only way to observe a tradition.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Our Approach to Content</h2>
          <ul className="list-disc list-inside mb-8 text-yellow-200/80 space-y-2 ml-2">
            <li><strong className="text-yellow-300">Easy to understand:</strong> Religious and traditional information should not need to be difficult to find or understand.</li>
            <li><strong className="text-yellow-300">Useful:</strong> Pages are designed around practical questions people commonly have about Panchang, festivals, prayers, rituals, and Hindu traditions.</li>
            <li><strong className="text-yellow-300">Accessible:</strong> Mandirpedia is designed for users across India and for people around the world who want to learn about Hindu traditions.</li>
            <li><strong className="text-yellow-300">Respectful:</strong> We aim to handle religious content with care and respect for different Hindu traditions and regional practices.</li>
            <li><strong className="text-yellow-300">Updated:</strong> Calendar-based information, festival dates, and daily timings are updated as required.</li>
          </ul>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Accuracy and Regional Differences</h2>
          <p className="mb-8">
            Religious calendars and Panchang calculations can depend on location, time zone, astronomical calculations, and the calculation method being followed. As a result, information on Mandirpedia may sometimes differ from another Panchang or religious calendar. We encourage users to verify important religious dates and Muhurat with a trusted local source when accuracy is especially important for a ceremony or event.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Built for the Digital Generation</h2>
          <p className="mb-8">
            Many people today discover religious information through search engines, mobile phones, and digital platforms. Mandirpedia is designed with this change in mind. We want traditional knowledge to remain easy to discover and accessible to people who may be looking for it online for the first time.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Our Vision</h2>
          <p className="mb-4">
            Our vision is to build a useful digital knowledge platform around Hindu devotional and cultural information. We want Mandirpedia to grow into a place where people can explore Panchang, Festivals, Vrat, Puja, Aarti, Chalisa, Katha, Mantra, Temples, and Hindu traditions in one connected platform.
          </p>

          <div className="mt-10 p-6 bg-yellow-900/10 rounded-xl border border-yellow-700/30 text-center">
            <h3 className="font-heading text-lg font-bold text-yellow-400 mb-2">Connect With Us</h3>
            <p className="text-sm mb-4">
              We welcome feedback, corrections, suggestions, and information that can help improve Mandirpedia.
            </p>
            <p className="text-sm text-yellow-300">Email: akcatalystsoftware@gmail.com</p>
            <p className="text-sm text-yellow-300">Website: Mandirpedia.com</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
