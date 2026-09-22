import Link from "next/link";
import { HoraSlot } from "@/utils/panchangApi";

interface HoraProps {
  hora: HoraSlot[];
}

export default function HoraSection({ hora }: HoraProps) {
  // Let's just show top 4 day and top 4 night on dashboard, or simply link to /hora
  // Since hora has 24 slots (12 day, 12 night), maybe show first 6 upcoming or just a short summary.
  // Actually, Mandirpedia just shows a preview table. Let's just slice first 4.

  const day = hora.filter(h => h.meta === "Day").slice(0, 4);
  
  return (
    <section id="hora" className="py-8 max-w-7xl mx-auto px-4 sm:px-6">
      <h2 className="font-heading text-yellow-400 text-sm uppercase tracking-[0.2em] flex items-center gap-3 mb-6">
        <span className="flex-1 h-px bg-gradient-to-r from-transparent to-yellow-800/50" />
        Hora Muhurat
        <span className="font-hindi text-yellow-600 text-base font-normal">होरा मुहूर्त</span>
        <span className="flex-1 h-px bg-gradient-to-l from-transparent to-yellow-800/50" />
      </h2>

      <div className="bg-[#1a1208] border border-yellow-900/40 rounded-xl overflow-hidden max-w-2xl mx-auto">
        <div className="px-4 py-3 border-b border-yellow-900/30 bg-yellow-900/10">
          <div className="font-heading text-yellow-400 text-sm font-semibold">Upcoming Hora Slots</div>
        </div>
        <div className="divide-y divide-yellow-900/20">
          {day.map((slot, i) => (
            <div
              key={i}
              className="flex items-center justify-between px-4 py-2.5 hover:bg-yellow-400/5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold bg-indigo-900 text-indigo-400">
                  {i + 1}
                </span>
                <div>
                  <span className="font-heading text-yellow-200 text-sm">{slot.name}</span>
                  {slot.nameHi && slot.nameHi !== slot.name && (
                    <span className="font-hindi text-yellow-600/50 text-xs ml-2">({slot.nameHi})</span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-yellow-600/60 text-xs hidden sm:block">{slot.startTime} – {slot.endTime}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase bg-yellow-950 text-yellow-400 border border-yellow-800/50">
                  {slot.meta}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 text-center">
        <Link href="/hora" className="text-xs text-yellow-500/60 hover:text-yellow-400 transition-colors underline underline-offset-2">
          View full Hora details →
        </Link>
      </div>
    </section>
  );
}
