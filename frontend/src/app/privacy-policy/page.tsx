import Navbar from "@/app/components/MandirpediaHome/components/Navbar";
import Footer from "@/app/components/MandirpediaHome/components/Footer";
import styles from "@/app/components/MandirpediaHome/MandirpediaHome.module.css";

export default function PrivacyPolicyPage() {
  return (
    <div className={`${styles.shell} ${styles.detailPage} min-h-screen`}>
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-[#0f0b06] border border-yellow-800/30 rounded-2xl p-6 md:p-10 prose-devotional text-[15px] text-yellow-100/90 leading-relaxed font-sans">
          <h1 className="font-heading text-3xl font-bold text-yellow-400 mb-2">Privacy Policy</h1>
          <p className="text-yellow-600/70 text-xs mb-8 uppercase tracking-widest font-heading">Last Updated: October 1, 2026</p>

          <p className="mb-6">
            Welcome to Mandirpedia.com (“Mandirpedia,” “we,” “our,” or “us”). Mandirpedia provides information and tools related to Hindu Panchang, Hindu calendars, Tithi, Nakshatra, Choghadiya, Rahu Kaal, Shubh Muhurat, festivals, and other related cultural and religious calendar information.
          </p>
          <p className="mb-6">
            We respect your privacy and are committed to protecting the information you share with us. This Privacy Policy explains what information we may collect, how we use it, and the choices available to you when you use Mandirpedia.com.
          </p>
          <p className="mb-8">
            By using our website, you agree to the practices described in this Privacy Policy.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">1. Information We Collect</h2>
          <p className="mb-4">We may collect different types of information depending on how you use Mandirpedia.</p>
          <strong className="text-yellow-300 block mb-2">Information You Provide</strong>
          <p className="mb-2">You may voluntarily provide information when you:</p>
          <ul className="list-disc list-inside mb-4 text-yellow-200/80 space-y-1 ml-2">
            <li>Contact us through email or a contact form</li>
            <li>Send feedback or report an issue</li>
            <li>Subscribe to any updates or communications</li>
            <li>Communicate with us regarding the website or its content</li>
          </ul>
          <p className="mb-6">This information may include your name, email address, and any other information you choose to provide.</p>

          <strong className="text-yellow-300 block mb-2">Automatically Collected Information</strong>
          <p className="mb-2">When you visit Mandirpedia.com, certain technical information may be collected automatically. This may include:</p>
          <ul className="list-disc list-inside mb-4 text-yellow-200/80 space-y-1 ml-2 grid grid-cols-2">
            <li>IP address</li>
            <li>Browser type and version</li>
            <li>Device type</li>
            <li>Operating system</li>
            <li>Pages visited</li>
            <li>Time spent on pages</li>
            <li>Referring website</li>
            <li>Date and time of visits</li>
          </ul>
          <p className="mb-8">This information is generally used for website operations, analytics, security, and improving the user experience.</p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">2. Location Information</h2>
          <p className="mb-4">
            Mandirpedia may use your selected city or location to provide location-specific Panchang information. For example, Panchang, Choghadiya, sunrise, sunset, Rahu Kaal, and other timings can vary depending on geographic location.
          </p>
          <p className="mb-8">
            If you manually select a city or location, we may use that selection to display relevant information. Mandirpedia does not require you to provide your precise physical address simply to browse the website.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">3. Cookies</h2>
          <p className="mb-2">Mandirpedia may use cookies and similar technologies to improve website functionality and understand how visitors use the website. Cookies may be used for purposes such as:</p>
          <ul className="list-disc list-inside mb-4 text-yellow-200/80 space-y-1 ml-2">
            <li>Remembering preferences and maintaining website functionality</li>
            <li>Understanding website traffic and improving website performance</li>
            <li>Measuring content engagement and supporting advertising, where applicable</li>
          </ul>
          <p className="mb-8">You can control or disable cookies through your browser settings. Disabling certain cookies may affect some website functionality.</p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">4. Analytics</h2>
          <p className="mb-8">
            We may use third-party analytics services to understand how visitors interact with Mandirpedia. These services may collect information such as pages viewed, approximate geographic information, device information, browser information, and website interaction data. Analytics information is used to understand website usage, identify technical issues, improve content, and improve the overall user experience.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">5. Advertising</h2>
          <p className="mb-8">
            Mandirpedia may display advertisements from third-party advertising providers. Advertising providers may use cookies, identifiers, or similar technologies to display and measure advertisements and may collect information about users' interactions with advertisements. Where required by applicable law, appropriate consent mechanisms may be provided for cookies and personalized advertising. You can manage certain advertising and cookie preferences through your browser or the relevant privacy controls provided on the website.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">6. How We Use Information</h2>
          <p className="mb-2">We may use collected information to:</p>
          <ul className="list-disc list-inside mb-4 text-yellow-200/80 space-y-1 ml-2 grid grid-cols-2">
            <li>Operate and maintain Mandirpedia</li>
            <li>Provide Panchang and calendar services</li>
            <li>Display location-relevant information</li>
            <li>Improve website content and functionality</li>
            <li>Understand website usage</li>
            <li>Monitor website performance</li>
            <li>Detect and prevent fraud and security issues</li>
            <li>Respond to questions and feedback</li>
            <li>Communicate with users when necessary</li>
            <li>Comply with applicable laws</li>
          </ul>
          <p className="mb-8">We do not use personal information for purposes unrelated to the operation of Mandirpedia without an appropriate legal basis or your consent where required.</p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">7. Sharing of Information</h2>
          <p className="mb-4">We do not sell your personal information.</p>
          <p className="mb-2">We may share information with trusted third-party service providers when necessary to operate and improve Mandirpedia. These providers may support services such as:</p>
          <ul className="list-disc list-inside mb-4 text-yellow-200/80 space-y-1 ml-2">
            <li>Website hosting, Analytics, Advertising, Security, Email communication, Technical infrastructure</li>
          </ul>
          <p className="mb-8">These service providers may process information on our behalf and are expected to use it only for the services they provide. We may also disclose information when required by law, legal process, government request, or when necessary to protect our rights, users, website, or other persons.</p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">8. Third-Party Websites</h2>
          <p className="mb-8">
            Mandirpedia may contain links to third-party websites, services, or resources. If you click on a third-party link, you will leave Mandirpedia and be subject to the privacy policy and terms of that third party. We are not responsible for the privacy practices, content, security, or policies of third-party websites. We recommend reviewing the privacy policy of any external website you visit.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">9. Children's Privacy</h2>
          <p className="mb-8">
            Mandirpedia is intended for a general audience. We do not knowingly collect personal information from children in violation of applicable laws. If you believe that a child has provided personal information to us without appropriate consent, please contact us at akcatalystsoftware@gmail.com so that we can review and take appropriate action.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">10. Data Security</h2>
          <p className="mb-8">
            We take reasonable technical and organizational measures to protect information handled through Mandirpedia. However, no website, online service, or method of transmitting information over the internet can be guaranteed to be completely secure. Therefore, while we work to protect information, we cannot guarantee absolute security.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">11. Data Retention</h2>
          <p className="mb-8">
            We retain information only for as long as reasonably necessary for the purposes described in this Privacy Policy, including providing services, maintaining records, resolving disputes, preventing abuse, and complying with legal obligations. The retention period may vary depending on the type of information and the reason it was collected.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">12. Your Privacy Rights</h2>
          <p className="mb-2">Depending on where you live and applicable law, you may have certain rights regarding your personal information. These may include the right to:</p>
          <ul className="list-disc list-inside mb-4 text-yellow-200/80 space-y-1 ml-2">
            <li>Request access to personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of certain personal information</li>
            <li>Object to or restrict certain processing</li>
            <li>Withdraw consent where processing is based on consent</li>
            <li>Request information about how your data is processed</li>
          </ul>
          <p className="mb-8">To make a privacy-related request, contact us at: Email: akcatalystsoftware@gmail.com. We may need to verify your identity before processing certain requests.</p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">13. International Visitors</h2>
          <p className="mb-8">
            Mandirpedia may be accessible to users from different countries. If you access the website from outside India, your information may be processed in countries where Mandirpedia or its service providers operate. By using the website, you acknowledge that information may be processed in accordance with applicable laws and the arrangements described in this Privacy Policy.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">14. Hindu Calendar and Religious Information</h2>
          <p className="mb-8">
            Mandirpedia provides Panchang and Hindu calendar information for informational and cultural purposes. Panchang calculations and traditional interpretations may vary depending on location, calculation methods, regional traditions, and other factors. Information displayed on Mandirpedia should not be considered professional, legal, financial, medical, or other specialized advice. Users should independently verify important dates, timings, or religious requirements where accuracy is particularly important.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">15. Changes to This Privacy Policy</h2>
          <p className="mb-8">
            We may update this Privacy Policy from time to time to reflect changes in our website, services, technology, legal requirements, or privacy practices. When we make changes, we will update the “Last Updated” date at the top of this page. We encourage you to review this page periodically to stay informed about how we handle information.
          </p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">16. Contact Us</h2>
          <p className="mb-2">If you have questions, concerns, requests, or complaints regarding this Privacy Policy or the privacy practices of Mandirpedia, please contact us:</p>
          <p className="mb-8">Email: akcatalystsoftware@gmail.com<br/>Website: Mandirpedia.com<br/>We will make reasonable efforts to review and respond to privacy-related inquiries.</p>

          <h2 className="font-heading text-xl font-semibold text-yellow-400 mb-3">17. Consent</h2>
          <p className="mb-8">
            By using Mandirpedia.com, you acknowledge that you have read and understood this Privacy Policy and agree to the practices described here, subject to your rights under applicable privacy laws.
          </p>

          <div className="mt-10 pt-6 border-t border-yellow-900/30 text-sm text-yellow-600/70 text-center">
            <p>Mandirpedia.com</p>
            <p>Operated by Ak Catalyst Software</p>
            <p>Contact: akcatalystsoftware@gmail.com</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
