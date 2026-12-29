import { useState, useEffect, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { CLINIC_INFO, SERVICES } from "../data/services";

interface LocationBookingSectionProps {
  selectedService: string;
}

const CONTACT_MARQUEE = [
  "📧 rishabphysio@gmail.com",
  "📞 +91 98450 00000",
  "📍 Tank Bund Road, Indira Nagar, Ittige Gudu, Mysuru, Karnataka",
  "🕒 Mon–Sat: 9:00 AM – 1:30 PM & 4:00 PM – 8:30 PM",
];

export function LocationBookingSection({
  selectedService,
}: LocationBookingSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(selectedService || SERVICES[0].name);
  const [slot, setSlot] = useState("Morning (9:00 AM – 1:30 PM)");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setSubmitted(false);
    }
  }, [selectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!/^[A-Za-z\s]+$/.test(trimmedName)) {
      setFormError(
        "Patient name must contain only alphabets (no numbers or special characters)."
      );
      return;
    }
    if (/(.)\1{3,}/i.test(trimmedName)) {
      setFormError(
        "Patient name cannot contain the same character more than 3 times consecutively."
      );
      return;
    }
    if (!/^[6-9]\d{9}$/.test(trimmedPhone)) {
      setFormError(
        "Phone number must be exactly 10 digits starting with 6, 7, 8, or 9."
      );
      return;
    }

    setFormError(null);
    setSubmitted(true);
  };

  return (
    <div id="contact">
      {/* Continuous Right-to-Left Contact Marquee Above Footer */}
      <div className="overflow-hidden border-y border-[#0084FF]/30 bg-[#0084FF] py-3 text-white">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-12 text-xs font-bold tracking-wide sm:text-sm"
        >
          {[...CONTACT_MARQUEE, ...CONTACT_MARQUEE].map((item, idx) => (
            <span key={idx} className="whitespace-nowrap">
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Standardized Logo-Colored Footer (Visit Our Clinic + Book Your Session + Socials) */}
      <footer className="bg-gradient-to-br from-[#0D0D8C] via-[#10107A] to-[#080852] pt-16 pb-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Visit Our Clinic */}
            <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/5 p-8 backdrop-blur-md lg:col-span-5">
              <div>
                <span className="text-xs font-bold tracking-[0.18em] text-[#38BDF8] uppercase">
                  Visit Our Clinic
                </span>
                <h2
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="mt-3 text-2xl font-black text-white sm:text-3xl"
                >
                  {CLINIC_INFO.name}
                </h2>

                <div className="mt-7 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#38BDF8]" />
                    <p className="text-sm leading-relaxed text-slate-200">
                      {CLINIC_INFO.address}
                    </p>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#38BDF8]" />
                    <div className="space-y-1 text-sm text-slate-200">
                      {CLINIC_INFO.timings.map((t) => (
                        <div key={t.days}>
                          <span className="font-bold text-white">{t.days}:</span>{" "}
                          {t.hours}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 text-sm text-slate-200">
                    <Mail className="h-5 w-5 shrink-0 text-[#38BDF8]" />
                    <span>rishabphysio@gmail.com</span>
                  </div>

                  <div className="flex items-center gap-3.5 text-sm text-slate-200">
                    <Phone className="h-5 w-5 shrink-0 text-[#38BDF8]" />
                    <span>+91 98450 00000</span>
                  </div>
                </div>
              </div>

              <a
                href={CLINIC_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0084FF] px-5 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#38BDF8] hover:text-[#0D0D8C]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            {/* Right: Book Your Session */}
            <div className="rounded-3xl border border-white/15 bg-white p-8 text-slate-900 shadow-2xl lg:col-span-7">
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.18em] text-[#0084FF] uppercase">
                <Calendar className="h-4 w-4" />
                <span>Book Your Session</span>
              </div>
              <h3
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="mt-2 text-2xl font-black text-[#0D0D8C] sm:text-3xl"
              >
                Schedule a Consultation
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Select your preferred therapy and time slot. Our clinic team
                will confirm your appointment promptly.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center"
                >
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                  <h4 className="font-display mt-3 text-xl font-bold text-slate-900">
                    Appointment Request Received
                  </h4>
                  <p className="mt-2 text-sm text-slate-600">
                    Thank you,{" "}
                    <span className="font-bold text-slate-900">{name}</span>. We
                    have noted your request for{" "}
                    <span className="font-bold text-[#0D0D8C]">{service}</span>{" "}
                    ({slot}).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                    }}
                    className="mt-5 rounded-full border border-slate-200 bg-white px-5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                  >
                    Book Another Session
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="patient-name"
                        className="block text-xs font-bold text-slate-700"
                      >
                        Patient Name
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          const alphaOnly = e.target.value.replace(/[^A-Za-z\s]/g, "");
                          const noFourRepeat = alphaOnly.replace(/(.)\1{3,}/gi, "$1$1$1");
                          setName(noFourRepeat);
                          setFormError(null);
                        }}
                        placeholder="Enter your full name"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFF] px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-[#0084FF] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="patient-phone"
                        className="block text-xs font-bold text-slate-700"
                      >
                        Phone Number
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        required
                        maxLength={10}
                        value={phone}
                        onChange={(e) => {
                          const digits = e.target.value
                            .replace(/\D/g, "")
                            .replace(/^[^6-9]+/, "")
                            .slice(0, 10);
                          setPhone(digits);
                          setFormError(null);
                        }}
                        placeholder="98XXXXXXXX"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFF] px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-[#0084FF] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="therapy-select"
                        className="block text-xs font-bold text-slate-700"
                      >
                        Select Therapy / Service
                      </label>
                      <select
                        id="therapy-select"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFF] px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#0084FF] focus:bg-white"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="slot-select"
                        className="block text-xs font-bold text-slate-700"
                      >
                        Preferred Time Slot
                      </label>
                      <select
                        id="slot-select"
                        value={slot}
                        onChange={(e) => setSlot(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFF] px-4 py-3 text-sm text-slate-900 outline-none focus:border-[#0084FF] focus:bg-white"
                      >
                        <option>Morning (9:00 AM – 1:30 PM)</option>
                        <option>Evening (4:00 PM – 8:30 PM)</option>
                      </select>
                    </div>
                  </div>

                  {formError && (
                    <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0D0D8C] to-[#0084FF] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0084FF]/25 transition-all hover:scale-[1.01]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Request Appointment</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Bottom Bar: Copyright & Animated Social Media Icons */}
          <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/15 pt-8 sm:flex-row">
            <div className="text-center text-xs text-slate-300 sm:text-left">
              <p className="font-bold text-white">
                {CLINIC_INFO.name} · {CLINIC_INFO.doctorName}
              </p>
              <p className="mt-1 text-slate-300">
                © {new Date().getFullYear()} Rishab Physiotherapy &amp;
                Rehabilitation. All rights reserved. ·{" "}
                <a
                  href="https://www.navabharathtechnologies.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#38BDF8] underline-offset-4 hover:underline"
                >
                  Powered by Navabharath Technologies
                </a>
              </p>
            </div>

            <div className="flex items-center gap-3">
              {[
                {
                  label: "Instagram",
                  href: "https://www.instagram.com/rishab_physiotherapy_/",
                  external: true,
                  svg: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                    </svg>
                  ),
                },
                {
                  label: "Facebook",
                  href: "#contact",
                  svg: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  ),
                },
                {
                  label: "YouTube",
                  href: "#contact",
                  svg: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                      <rect x="2" y="5" width="20" height="14" rx="4" />
                      <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" />
                    </svg>
                  ),
                },
                {
                  label: "Email",
                  href: "mailto:rishabphysio@gmail.com",
                  svg: <Mail className="h-4 w-4" />,
                },
              ].map(({ svg, label, href, external }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  whileHover={{ scale: 1.18, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[#38BDF8] hover:bg-[#0084FF]"
                >
                  {svg}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
