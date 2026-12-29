import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { SERVICES, type ClinicService } from "../data/services";

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

interface ServiceStageProps {
  service: ClinicService;
  index: number;
  onSelectService: (serviceName: string) => void;
}

function ServiceScrollStage({
  service,
  index,
  onSelectService,
}: ServiceStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const isLeft = index % 2 === 0;

  // Phase 1 (0 -> 0.25): True fullscreen HD image (100vw x 100vh)
  // Phase 2 (0.25 -> 0.60): Image smoothly glides & resizes alternately Left or Right
  const imageWidth = useTransform(scrollYProgress, [0.15, 0.55], ["100%", "48%"]);
  const imageHeight = useTransform(scrollYProgress, [0.15, 0.55], ["100vh", "76vh"]);
  const imageLeft = useTransform(
    scrollYProgress,
    [0.15, 0.55],
    ["0%", isLeft ? "2%" : "50%"]
  );
  const imageRadius = useTransform(scrollYProgress, [0.15, 0.55], [0, 24]);

  const contentOpacity = useTransform(scrollYProgress, [0.35, 0.6], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.35, 0.6], [36, 0]);

  return (
    <div ref={stageRef} className="relative h-[190vh] bg-white">
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden bg-white">
        {/* Fullscreen-to-Left-Panel HD Image (object-cover, zero blurry sidebars) */}
        <motion.div
          style={{
            width: imageWidth,
            height: imageHeight,
            left: imageLeft,
            borderRadius: imageRadius,
          }}
          className="absolute top-1/2 z-10 flex -translate-y-1/2 items-center justify-center overflow-hidden shadow-2xl shadow-[#0D0D8C]/15"
        >
          {service.image && (
            <img
              src={service.image}
              alt={service.name}
              className="h-full w-full object-cover object-center"
              loading="lazy"
            />
          )}
        </motion.div>

        {/* Opposite Panel: Full-Height Detailed Clinical Content */}
        <motion.div
          style={{
            opacity: contentOpacity,
            y: contentY,
          }}
          className={`relative z-20 flex w-full flex-col justify-center px-6 py-10 sm:px-10 lg:w-[48%] ${
            isLeft ? "ml-auto lg:pr-14" : "mr-auto lg:pl-14"
          }`}
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#0084FF] uppercase">
            {service.category}
          </span>

          <h3
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-2 text-3xl leading-tight font-black text-[#0D0D8C] sm:text-4xl lg:text-5xl"
          >
            {service.name}
          </h3>

          <p className="mt-3 text-base font-bold text-[#0084FF] sm:text-lg">
            {service.tagline}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
            {service.description}
          </p>

          <div className="mt-5 space-y-2.5 rounded-2xl border border-slate-200/80 bg-[#F8FAFF] p-4">
            <div className="text-xs font-bold tracking-wider text-[#0D0D8C] uppercase">
              Key Benefits
            </div>
            {service.benefits.map((b) => (
              <div
                key={b}
                className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0084FF]" />
                <span>{b}</span>
              </div>
            ))}
            <div className="border-t border-slate-200/80 pt-2 text-xs text-slate-600">
              <span className="font-bold text-[#0D0D8C]">Suitable for:</span>{" "}
              {service.suitableFor}
            </div>
          </div>

          <div className="mt-7">
            <a
              href="#contact"
              onClick={() => onSelectService(service.name)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0D0D8C] to-[#0084FF] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0084FF]/25 transition-transform hover:scale-[1.03]"
            >
              <span>Book {service.name}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="relative bg-white pt-20">
      {/* Section Intro Header */}
      <div className="mx-auto max-w-7xl px-4 pb-8 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#0084FF] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Comprehensive Clinical Modalities</span>
        </div>
        <h2
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl"
        >
          Our 18 Specialized Services
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
          Scroll down to experience each therapy in fullscreen—watch each
          modality align to reveal its complete clinical details.
        </p>
      </div>

      {/* Sequential Fullscreen-to-Alternating-Panel Scroll Stages for All 18 Services */}
      <div>
        {SERVICES.map((service, index) => (
          <ServiceScrollStage
            key={service.id}
            service={service}
            index={index}
            onSelectService={onSelectService}
          />
        ))}
      </div>
    </section>
  );
}
