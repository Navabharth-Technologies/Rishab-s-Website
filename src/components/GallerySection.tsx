import { motion } from "framer-motion";
import { Camera } from "lucide-react";

const GALLERY_ITEMS = [
  { id: "g-1", title: "Rishab Brand Wall & Lounge", src: `${import.meta.env.BASE_URL}gallery/gallery-1.jpg` },
  { id: "g-2", title: "Degrees & Registrations", src: `${import.meta.env.BASE_URL}gallery/gallery-2.jpg` },
  { id: "g-3", title: "Treatment & Therapy Beds", src: `${import.meta.env.BASE_URL}gallery/gallery-3.jpg` },
  { id: "g-4", title: "Waiting Lounge", src: `${import.meta.env.BASE_URL}gallery/gallery-4.jpg` },
  { id: "g-5", title: "Rehabilitation & Gym Zone", src: `${import.meta.env.BASE_URL}gallery/gallery-5.jpg` },
  { id: "g-6", title: "MPT Graduation & Gold Medal", src: `${import.meta.env.BASE_URL}gallery/gallery-6.jpg` },
  { id: "g-7", title: "Doctor Consultation Cabin", src: `${import.meta.env.BASE_URL}gallery/gallery-7.jpg` },
  { id: "g-8", title: "Clinical Inspiration", src: `${import.meta.env.BASE_URL}gallery/gallery-8.jpg` },
  { id: "g-9", title: "Reception Desk", src: `${import.meta.env.BASE_URL}gallery/gallery-9.jpg` },
];

export function GallerySection() {
  return (
    <section id="gallery" className="relative bg-[#F8FAFF] pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-4 pb-8 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#0084FF] uppercase">
          <Camera className="h-3.5 w-3.5" />
          <span>Clinic &amp; Facility</span>
        </div>
        <h2
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          className="mt-3 text-3xl font-black text-[#0D0D8C] sm:text-5xl"
        >
          Our Clinic Gallery
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
          Scroll through each fullscreen clinic photo—each new view layers
          smoothly over the previous one.
        </p>
      </div>

      {/* Fullscreen Layered Scroll-Stack */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {GALLERY_ITEMS.map((item, idx) => (
          <div
            key={item.id}
            style={{ zIndex: idx + 1 }}
            className="sticky top-[74px] flex h-[calc(100svh-74px)] items-center justify-center py-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl shadow-[#0D0D8C]/15 sm:p-5"
            >
              <img
                src={item.src}
                alt={item.title}
                className="max-h-[calc(100%-3.5rem)] w-full rounded-2xl object-contain"
                loading="lazy"
              />
              <div className="mt-3 flex items-center gap-2 rounded-full bg-[#EFF6FF] px-5 py-1.5">
                <span className="font-display text-xs font-extrabold text-[#0084FF]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-sm font-bold text-[#0D0D8C] sm:text-base">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
