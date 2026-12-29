import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";

const HOSPITAL_NAME = "RISHAB PHYSIOTHERAPY & REHABILITATION";
const ABOUT_TEXT =
  "Rishab Physiotherapy & Rehabilitation in Ittige Gudu, Mysuru is led by Dr. Vinod Kumar Sirvi M (PT) (BPT, MPT), backed by 8 years of active clinical practice. We emphasize accurate diagnostic evaluations, patient-centered consultations, and personalized treatment plans for lasting pain-free recovery.";

export function Hero({ ready }: { ready: boolean }) {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Phase 1 (0.05 -> 0.45): Typewriter for hospital name
  const nameCharCount = useTransform(
    scrollYProgress,
    [0.05, 0.45],
    [0, HOSPITAL_NAME.length]
  );
  // Phase 2 (0.48 -> 0.88): Typewriter for About the Hospital
  const aboutCharCount = useTransform(
    scrollYProgress,
    [0.48, 0.88],
    [0, ABOUT_TEXT.length]
  );

  const [visibleNameChars, setVisibleNameChars] = useState(0);
  const [visibleAboutChars, setVisibleAboutChars] = useState(0);

  useMotionValueEvent(nameCharCount, "change", (latest) => {
    setVisibleNameChars(
      Math.min(HOSPITAL_NAME.length, Math.max(0, Math.round(latest)))
    );
  });

  useMotionValueEvent(aboutCharCount, "change", (latest) => {
    setVisibleAboutChars(
      Math.min(ABOUT_TEXT.length, Math.max(0, Math.round(latest)))
    );
  });

  // Subtle downward shift of the 3D bone as user scrolls so it stays fully visible below the text
  const boneScrollY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  // Smooth background transition from pure white to logo-matching Royal Blue (#0D0D8C)
  const bgColor = useTransform(scrollYProgress, [0, 0.75], ["#ffffff", "#0d0d8c"]);
  const titleColor = useTransform(scrollYProgress, [0, 0.5], ["#0d0d8c", "#ffffff"]);
  const aboutColor = useTransform(scrollYProgress, [0.4, 0.75], ["#334155", "#e2e8f0"]);

  const typedName = HOSPITAL_NAME.slice(0, visibleNameChars);
  const typedAbout = ABOUT_TEXT.slice(0, visibleAboutChars);

  return (
    <section id="top" ref={containerRef} className="relative h-[280vh]">
      {/* Sticky Full-Viewport Stage */}
      <motion.div
        style={{ backgroundColor: bgColor }}
        className="sticky top-0 flex h-screen w-full flex-col items-center justify-start overflow-hidden pt-28"
      >
        {/* Top Text Block: Full-Screen-Width Cleanly Aligned */}
        <div className="relative z-20 mx-auto w-full max-w-6xl px-6 text-center sm:px-12">
          <div className="min-h-[3.5rem] sm:min-h-[4.5rem]">
            <motion.h1
              style={{ color: titleColor }}
              className="font-display text-2xl leading-tight font-extrabold tracking-tight uppercase sm:text-4xl lg:text-5xl"
            >
              {typedName}
              {visibleNameChars > 0 && visibleNameChars < HOSPITAL_NAME.length && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.75, repeat: Infinity }}
                  className="ml-1 inline-block h-[0.9em] w-[3px] bg-[#0084FF] align-middle"
                />
              )}
            </motion.h1>
          </div>

          <div className="mt-4 min-h-[4rem]">
            <motion.p
              style={{ color: aboutColor }}
              className="mx-auto w-full max-w-4xl text-justify text-sm leading-relaxed font-medium sm:text-base lg:text-lg"
            >
              {typedAbout}
              {visibleAboutChars > 0 && visibleAboutChars < ABOUT_TEXT.length && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.75, repeat: Infinity }}
                  className="ml-1 inline-block h-[0.9em] w-[2px] bg-[#38BDF8] align-middle"
                />
              )}
            </motion.p>
          </div>
        </div>

        {/* Large 3D Bone: Falls from top on load, sits cleanly below the text */}
        <motion.div
          style={{ y: boneScrollY }}
          className="relative z-10 -mt-2 flex items-center justify-center [perspective:1200px]"
        >
          <motion.div
            initial={{ y: -480, opacity: 0, scale: 0.85 }}
            animate={
              ready
                ? {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    rotateY: [-16, 16, -16],
                    rotateX: [5, -5, 5],
                  }
                : { y: -480, opacity: 0, scale: 0.85 }
            }
            transition={{
              y: { duration: 1.2, ease: "easeOut" },
              opacity: { duration: 0.8 },
              scale: { duration: 1.0 },
              rotateY: { duration: 7, repeat: Infinity, ease: "easeInOut" },
              rotateX: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <img
              src={`${import.meta.env.BASE_URL}hero-bone.jpg`}
              alt="3D Anatomical Knee Joint and Femur Bone"
              className="h-[52vh] w-auto object-contain mix-blend-multiply [mask-image:radial-gradient(closest-side,black_62%,transparent_98%)] sm:h-[60vh]"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
