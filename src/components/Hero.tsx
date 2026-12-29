import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const HOSPITAL_NAME = "RISHAB PHYSIOTHERAPY & REHABILITATION";
const ABOUT_TEXT =
  "Rishab Physiotherapy & Rehabilitation in Ittige Gudu, Mysuru is led by Dr. Vinod Kumar Sirvi M (PT) (BPT, MPT), backed by 8 years of active clinical practice. We emphasize accurate diagnostic evaluations, patient-centered consultations, and personalized treatment plans for lasting pain-free recovery.";

export function Hero({ ready }: { ready: boolean }) {
  const [visibleNameChars, setVisibleNameChars] = useState(0);
  const [visibleAboutChars, setVisibleAboutChars] = useState(0);
  const [blueMode, setBlueMode] = useState(false);

  useEffect(() => {
    if (!ready) return;

    let nameTimer: ReturnType<typeof setTimeout>;
    let aboutTimer: ReturnType<typeof setTimeout>;

    // Start typing hospital name automatically after the bone falls (~1.0s)
    const startTimer = setTimeout(() => {
      setBlueMode(true);
      let n = 0;
      const typeName = () => {
        n += 1;
        setVisibleNameChars(n);
        if (n < HOSPITAL_NAME.length) {
          nameTimer = setTimeout(typeName, 32);
        } else {
          // Automatically start typing the description right after the name
          let a = 0;
          const typeAbout = () => {
            a += 2;
            setVisibleAboutChars(Math.min(a, ABOUT_TEXT.length));
            if (a < ABOUT_TEXT.length) {
              aboutTimer = setTimeout(typeAbout, 18);
            }
          };
          aboutTimer = setTimeout(typeAbout, 150);
        }
      };
      typeName();
    }, 1000);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(nameTimer);
      clearTimeout(aboutTimer);
    };
  }, [ready]);

  const typedName = HOSPITAL_NAME.slice(0, visibleNameChars);
  const typedAbout = ABOUT_TEXT.slice(0, visibleAboutChars);

  return (
    <section id="top" className="relative h-screen overflow-hidden">
      <motion.div
        animate={{ backgroundColor: blueMode ? "#0d0d8c" : "#ffffff" }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
        className="flex h-full w-full flex-col items-center justify-start pt-28"
      >
        {/* Top Text Block: Hospital Name + About (auto-typed after bone falls) */}
        <div className="relative z-20 mx-auto w-full max-w-6xl px-6 text-center sm:px-12">
          <div className="min-h-[3.5rem] sm:min-h-[4.5rem]">
            <motion.h1
              animate={{ color: blueMode ? "#ffffff" : "#0d0d8c" }}
              transition={{ duration: 1.0 }}
              className="font-display text-2xl leading-tight font-extrabold tracking-tight uppercase sm:text-4xl lg:text-5xl"
            >
              {typedName}
              {visibleNameChars > 0 &&
                visibleNameChars < HOSPITAL_NAME.length && (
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
              animate={{ color: blueMode ? "#e2e8f0" : "#334155" }}
              transition={{ duration: 1.0 }}
              className="mx-auto w-full max-w-4xl text-justify text-sm leading-relaxed font-medium sm:text-base lg:text-lg"
            >
              {typedAbout}
              {visibleAboutChars > 0 &&
                visibleAboutChars < ABOUT_TEXT.length && (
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
        <div className="relative z-10 -mt-2 flex items-center justify-center [perspective:1200px]">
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
              y: { duration: 1.0, ease: "easeOut" },
              opacity: { duration: 0.7 },
              scale: { duration: 0.9 },
              rotateY: { duration: 7, repeat: Infinity, ease: "easeInOut" },
              rotateX: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <img
              src={`${import.meta.env.BASE_URL}hero-bone.jpg`}
              alt="3D Anatomical Knee Joint and Femur Bone"
              className="h-[52vh] w-auto object-contain mix-blend-multiply [mask-image:radial-gradient(closest-side,black_62%,transparent_98%)] sm:h-[58vh]"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
