import type { Metadata } from "next";
import Navbar from "@/app/components/MandirpediaHome/components/Navbar";
import Footer from "@/app/components/MandirpediaHome/components/Footer";
import styles from "@/app/components/MandirpediaHome/MandirpediaHome.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy | Mandirpedia",
  description: "How Mandirpedia collects, uses, and protects information, including data used by Google AdMob.",
  alternates: { canonical: "https://mandirpedia.com/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className={`${styles.shell} ${styles.detailPage} min-h-screen`}>
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-16">
        <article className="bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-6 md:p-10 prose-devotional text-[15px] text-yellow-100/90 leading-relaxed font-sans">
          <h1 className="font-heading text-3xl font-bold text-yellow-400 mb-2">Privacy Policy</h1>
          <p className="text-yellow-600/70 text-xs mb-8 uppercase tracking-widest font-heading">Last updated: 14 November 2026</p>

          <p className="mb-6">
            Mandirpedia provides Hindu Panchang, calendar, festival, and related cultural and religious information through its website and mobile app. This policy explains what information may be collected, how it is used, and the choices available to you.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Information we collect</h2>
          <p className="mb-2">We may collect information that you voluntarily provide when you contact us, send feedback, or report an issue, including your name, email address, and message.</p>
          <p className="mb-8">
            We and our service providers may also receive technical and usage information, such as your IP address, device and browser type, operating system, pages or features used, approximate location, app diagnostics, and interaction data. A city or location you select may be used to provide location-specific Panchang timings.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Advertising and Google AdMob</h2>
          <p className="mb-4">
            The Mandirpedia app shows advertisements provided by Google AdMob. AdMob may collect device identifiers, including your Advertising ID, as well as your IP address, ad interaction data, and diagnostic data. Google may use this information to provide, personalise, and measure ads, prevent fraud, and improve its advertising services.
          </p>
          <p className="mb-4">
            Learn more about how Google uses information from apps that use its services in Google&apos;s policy for partner sites and apps:{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noreferrer"
              className="text-yellow-300 underline underline-offset-4"
            >
              policies.google.com/technologies/partner-sites
            </a>.
          </p>
          <p className="mb-2">You can limit ad personalisation using your device settings:</p>
          <ul className="list-disc list-inside mb-8 text-yellow-200/80 space-y-1 ml-2">
            <li>Android: Settings &gt; Google &gt; Ads</li>
            <li>iOS: Settings &gt; Privacy &gt; Apple Advertising</li>
          </ul>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Cookies and analytics</h2>
          <p className="mb-8">
            Mandirpedia and its service providers may use cookies, mobile identifiers, and similar technologies to maintain functionality, remember preferences, understand usage, measure performance, support advertising, and identify technical or security issues. You can control website cookies through your browser settings.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">How we use information</h2>
          <ul className="list-disc list-inside mb-8 text-yellow-200/80 space-y-1 ml-2">
            <li>Operate, maintain, secure, and improve Mandirpedia</li>
            <li>Provide Panchang and calendar information relevant to your selected location</li>
            <li>Display and measure advertising</li>
            <li>Understand usage and resolve technical issues</li>
            <li>Respond to questions and feedback</li>
            <li>Comply with applicable legal obligations</li>
          </ul>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Sharing of information</h2>
          <p className="mb-8">
            We do not sell your personal information. We may share information with service providers that support hosting, analytics, advertising, communications, security, and technical infrastructure; when required by law; or when necessary to protect Mandirpedia, our users, or others. These third parties process information under their own terms and privacy policies where applicable.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Data retention and security</h2>
          <p className="mb-8">
            We retain information only for as long as reasonably necessary for the purposes described in this policy and applicable legal requirements. We use reasonable technical and organisational safeguards, but no method of electronic transmission or storage is completely secure.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Children&apos;s privacy</h2>
          <p className="mb-8">
            Mandirpedia is intended for a general audience. We do not knowingly collect personal information from children in violation of applicable law. Contact us if you believe a child has provided personal information without appropriate consent.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Your choices and rights</h2>
          <p className="mb-8">
            Depending on where you live, you may have rights to request access to, correction of, or deletion of personal information, or to object to or restrict certain processing. You may also withdraw consent where processing is based on consent. We may need to verify your identity before completing a request.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Changes to this policy</h2>
          <p className="mb-8">
            We may update this policy as our services, technology, legal requirements, or privacy practices change. We will post the revised policy on this page and update the date above.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">Contact us</h2>
          <p>
            For privacy questions or requests, email{" "}
            <a className="text-yellow-300 underline underline-offset-4" href="mailto:akcatalystsoftware@gmail.com">
              akcatalystsoftware@gmail.com
            </a>.
          </p>
        </article>
      </main>

      <Footer />
    </div>
  );
}
