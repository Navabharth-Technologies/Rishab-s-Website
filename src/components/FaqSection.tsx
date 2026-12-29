import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, HelpCircle, Sparkles } from "lucide-react";

const FAQS = [
  {
    q: "Do I need a doctor's referral before visiting Rishab Physiotherapy & Rehabilitation?",
    a: "No referral is required. Dr. Vinod Kumar Sirvi M (PT) conducts a comprehensive biomechanical and clinical assessment on your first visit and designs a personalized treatment plan.",
  },
  {
    q: "How long does each physiotherapy session take?",
    a: "A typical session lasts between 40 to 60 minutes, depending on whether your protocol includes manual therapy, electro-modalities (like Laser or Shockwave), and guided exercise rehabilitation.",
  },
  {
    q: "Is Dry Needling or Shockwave Therapy painful?",
    a: "Both are safe, evidence-based techniques. You may feel a brief, mild muscle twitch during Dry Needling or a tapping sensation during Shockwave Therapy, followed by noticeable pain relief and improved mobility.",
  },
  {
    q: "What should I wear or bring for my first consultation?",
    a: "Wear comfortable, loose-fitting clothing that allows easy movement of the affected joint. Please bring any recent X-rays, MRI reports, or surgical discharge summaries if available.",
  },
  {
    q: "How many sessions will I need for complete recovery?",
    a: "Acute muscle strains may improve in 3–5 sessions, while post-surgical, ligament, or neurological rehabilitation follows a structured multi-week milestone plan tailored to your healing pace.",
  },
];

export function FaqSection() {
  const [faqIndex, setFaqIndex] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const current = FAQS[faqIndex];

  useEffect(() => {
    setTypedChars(0);
    setShowAnswer(false);

    let charTimer: ReturnType<typeof setTimeout>;
    let nextTimer: ReturnType<typeof setTimeout>;

    const typeNext = (count: number) => {
      if (count <= current.q.length) {
        setTypedChars(count);
        charTimer = setTimeout(() => typeNext(count + 1), 28);
      } else {
        setShowAnswer(true);
        nextTimer = setTimeout(() => {
          setFaqIndex((prev) => (prev + 1) % FAQS.length);
        }, 4200);
      }
    };

    charTimer = setTimeout(() => typeNext(1), 250);

    return () => {
      clearTimeout(charTimer);
      clearTimeout(nextTimer);
    };
  }, [faqIndex, current.q]);

  return (
    <section id="faq" className="relative bg-[#F8FAFF] py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#0084FF] uppercase">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Patient Guide</span>
          </div>
          <h2
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-3 text-3xl font-black text-[#0D0D8C] sm:text-5xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            Watch our automated clinical assistant answer common patient
            questions, or click any topic below.
          </p>
        </motion.div>

        {/* AI Prompt Box */}
        <div className="mt-12 rounded-3xl border border-[#0084FF]/30 bg-white p-5 shadow-xl shadow-[#0D0D8C]/10 sm:p-8">
          {/* Prompt Input Bar */}
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFF] px-4 py-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0D0D8C] to-[#0084FF] text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <p className="font-display min-h-[1.5rem] text-sm font-bold text-[#0D0D8C] sm:text-base">
              {current.q.slice(0, typedChars)}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.7, repeat: Infinity }}
                className="ml-0.5 inline-block h-[1em] w-[2px] bg-[#0084FF] align-middle"
              />
            </p>
          </div>

          {/* Automated AI Response Area */}
          <div className="mt-5 min-h-[120px]">
            <AnimatePresence mode="wait">
              {showAnswer && (
                <motion.div
                  key={faqIndex}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="flex items-start gap-4 rounded-2xl bg-gradient-to-br from-[#0D0D8C] to-[#0084FF] p-5 text-white shadow-md"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#38BDF8]">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold tracking-wider text-[#38BDF8] uppercase">
                      Rishab Clinical Assistant
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-100 sm:text-base">
                      {current.a}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick Question Selector Pills */}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
            {FAQS.map((item, idx) => (
              <button
                key={item.q}
                type="button"
                onClick={() => setFaqIndex(idx)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                  idx === faqIndex
                    ? "bg-[#0D0D8C] text-white"
                    : "bg-[#EFF6FF] text-[#0D0D8C] hover:bg-[#0084FF] hover:text-white"
                }`}
              >
                Q{idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
