import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Rajeshwari N.",
    condition: "Post-Knee Surgery Rehab",
    quote:
      "After my knee surgery, I struggled to bend my leg. Dr. Vinod Kumar Sirvi's structured manual therapy and gait training helped me walk confidently within weeks.",
  },
  {
    name: "Karthik Gowda",
    condition: "Sports Injury & Dry Needling",
    quote:
      "Had severe shoulder pain from badminton. Two sessions of dry needling and laser therapy gave me massive relief. Very clean clinic and clear guidance.",
  },
  {
    name: "Suresh Babu M.",
    condition: "Cervical Traction & Shockwave",
    quote:
      "Years of neck stiffness and radiating arm pain were resolved with cervical traction and targeted exercises. Highly standardized and professional care in Mysuru.",
  },
  {
    name: "Meenakshi R.",
    condition: "Women's Health & Posture Care",
    quote:
      "Postnatal back pain made daily chores exhausting. The guided core and pelvic floor sessions restored my strength and posture completely.",
  },
  {
    name: "Arjun Kulkarni",
    condition: "ACL & Balance Rehabilitation",
    quote:
      "Returned to weekend cricket safely thanks to progressive balance drills, Kinesio taping, and 1-on-1 supervision at Rishab Physiotherapy.",
  },
];

const MARQUEE_ITEMS = [...TESTIMONIALS, ...TESTIMONIALS];

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-b from-white to-[#F2F8FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-xs font-bold tracking-[0.18em] text-[#0084FF] uppercase">
            Patient Stories
          </span>
          <h2
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-3 text-3xl font-black text-[#0D0D8C] sm:text-5xl"
          >
            Trusted by Patients Across Mysuru
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            Real recovery experiences from patients treated at Rishab
            Physiotherapy &amp; Rehabilitation.
          </p>
        </motion.div>
      </div>

      {/* Continuous Right-to-Left Animated Marquee */}
      <div className="relative mt-14 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          className="flex w-max gap-6 py-4"
        >
          {MARQUEE_ITEMS.map((item, idx) => (
            <motion.div
              key={`${item.name}-${idx}`}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="flex w-[340px] shrink-0 flex-col justify-between rounded-3xl border border-[#0084FF]/20 bg-white p-7 shadow-lg shadow-[#0D0D8C]/8 sm:w-[390px]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-[#0084FF]/35" />
                </div>

                <p
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="mt-5 text-base leading-relaxed font-semibold text-slate-700"
                >
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <div className="font-display text-sm font-extrabold text-[#0D0D8C]">
                  {item.name}
                </div>
                <div className="mt-0.5 text-xs font-bold text-[#0084FF]">
                  {item.condition}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
