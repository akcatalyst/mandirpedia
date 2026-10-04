import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-yellow-900/30 bg-[#0d0a05] mt-8">
      {/* Top decorative bar */}
      <div className="h-px bg-gradient-to-r from-transparent via-yellow-700/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🛕</span>
              <div>
                <div className="font-heading text-yellow-400 font-bold text-lg">Mandirpedia</div>
              </div>
            </div>
            <p className="font-hindi text-yellow-600/60 text-xs leading-relaxed">
              भारत का संपूर्ण वैदिक पंचांग पोर्टल। प्रतिदिन का पंचांग, चौघड़िया, राहुकाल, राशिफल और चालीसा।
            </p>
          </div>

          {/* Panchang Links */}
          <div>
            <div className="font-heading text-yellow-500 text-xs uppercase tracking-wider mb-3">Panchang</div>
            <ul className="space-y-2">
              {[
                { label: "Today's Panchang", href: "/panchang" },
                { label: "Chogadhiya", href: "/chogadhiya" },
                { label: "Rahukaal", href: "/rahukaal" },
                { label: "Hora", href: "/hora" },
                { label: "Muhurta", href: "/panchang#muhurta" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-yellow-600/60 hover:text-yellow-400 text-xs transition-colors font-hindi">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Devotional */}
          <div>
            <div className="font-heading text-yellow-500 text-xs uppercase tracking-wider mb-3">Devotional</div>
            <ul className="space-y-2">
              {[
                { label: "Chalisa", href: "/chalisa" },
                { label: "Aarti", href: "/#devotional" },
                { label: "Mantra", href: "/#devotional" },
                { label: "Bhajan", href: "/#devotional" },
                { label: "Vrat Katha", href: "/#devotional" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-yellow-600/60 hover:text-yellow-400 text-xs transition-colors font-hindi">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Rashifal */}
          <div>
            <div className="font-heading text-yellow-500 text-xs uppercase tracking-wider mb-3">Rashifal</div>
            <ul className="space-y-2">
              {[
                { label: "Daily Rashifal", href: "/rashifal" },
                { label: "Weekly Rashifal", href: "/rashifal" },
                { label: "Monthly Rashifal", href: "/rashifal" },
                { label: "2026 Rashifal", href: "/rashifal" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-yellow-600/60 hover:text-yellow-400 text-xs transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-yellow-900/20 mb-6" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-hindi text-yellow-700/50 text-xs">
            © {year} Mandirpedia. सर्वाधिकार सुरक्षित।
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              { label: "About Us", href: "/about" },
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms of Service", href: "/terms" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-yellow-700/50 hover:text-yellow-500 text-xs transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
