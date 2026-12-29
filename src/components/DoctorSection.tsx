import { useEffect, useRef } from "react";
import doctor from "./doctor.png";

const fonts =
  '@import url("https://fonts.googleapis.com/css2?family=Figtree:wght@400;700&family=Sora:wght@600;700;800&display=swap");';
const css =
  '\n.di{--navy:#12129a;--blue:#0a6fe0;--ink:#16204a;background:#F2F8FF;color:var(--ink);font-family:Figtree,system-ui,sans-serif;container-type:inline-size;overflow:hidden}\n.di *{box-sizing:border-box;margin:0;padding:0}\n.di .stage{display:grid;grid-template-columns:minmax(0,38fr) minmax(0,62fr);grid-template-rows:auto 1fr;grid-template-areas:"pic head" "pic body";column-gap:3.5cqw;min-height:calc(100svh - 74px);padding:0 4cqw 0 2cqw}\n.di .head{grid-area:head;padding-top:clamp(24px,5svh,56px)}\n.di h2{font:800 clamp(30px,4.1cqw,88px)/1.08 Sora,sans-serif;color:var(--navy);letter-spacing:-.02em}\n.di .role{font:600 clamp(17px,1.7cqw,34px)/1.4 Sora,sans-serif;color:var(--blue);margin-top:.35em}\n.di .pic{grid-area:pic;position:relative;min-height:320px}\n.di .pic img{position:absolute;inset:3% 0 0;width:100%;height:97%;object-fit:contain;object-position:bottom;filter:drop-shadow(0 18px 24px #12129a40)}\n.di .body{grid-area:body;display:flex;flex-direction:column;justify-content:flex-start;gap:22px;padding:18px 0 36px}\n.di .bio{font-size:clamp(16px,1.35cqw,28px);line-height:1.6}\n.di h3{font:700 clamp(18px,1.5cqw,30px) Sora,sans-serif;color:var(--navy);margin-bottom:14px}\n.di .tags{display:flex;flex-wrap:wrap;gap:12px}\n.di .tag{display:inline-flex;align-items:center;gap:10px;padding:10px 18px;border-radius:999px;border:1px solid transparent;box-shadow:0 6px 16px rgba(13,13,140,0.08)}\n.di .tag-1{background:#EFF6FF;border-color:#93C5FD;color:#0D0D8C}\n.di .tag-2{background:#ECFEFF;border-color:#67E8F9;color:#0E7490}\n.di .tag-3{background:#FFF1F2;border-color:#FDA4AF;color:#BE123C}\n.di .tag-4{background:#ECFDF5;border-color:#6EE7B7;color:#047857}\n.di .tag-5{background:#F5F3FF;border-color:#C4B5FD;color:#5B21B6}\n.di .tag strong{font:800 clamp(13px,1.05cqw,18px) Sora,sans-serif}\n.di .tag span{font-size:clamp(12px,0.95cqw,16px);font-weight:600;opacity:.9}\n.di .w{display:inline-block}\n.di.js .w{opacity:0;transform:translateY(.8em) rotate(4deg)}\n.di.js .tag{opacity:0;transform:translateY(16px) scale(.86)}\n.di.js .pic img{opacity:0;transform:translate(70%,-110%)}\n.di.on .w{animation:word .6s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:var(--d)}\n.di.on .tag{animation:tagPop .5s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:var(--d)}\n.di.on .pic img{animation:fall 1.5s .9s forwards}\n@keyframes word{to{opacity:1;transform:none}}\n@keyframes tagPop{to{opacity:1;transform:none}}\n@keyframes fall{0%{opacity:1;transform:translate(70%,-110%);animation-timing-function:cubic-bezier(.5,0,1,1)}50%{opacity:1;transform:translate(70%,0);animation-timing-function:ease-out}60%{opacity:1;transform:translate(70%,-3%)}68%{opacity:1;transform:translate(70%,0);animation-timing-function:cubic-bezier(.6,0,.2,1)}100%{opacity:1;transform:none}}\n@container (max-width:860px){.di .stage{grid-template-columns:1fr;grid-template-areas:"head" "pic" "body";padding:0 20px;text-align:left}.di .pic{height:62svh}.di .pic img,.di.js .pic img{--x:0}}\n@media (prefers-reduced-motion:reduce){.di.js .w,.di.js .tag,.di.js .pic img{opacity:1;transform:none;animation:none}}\n@media (max-width:860px){@keyframes fall{0%{opacity:1;transform:translateY(-110%);animation-timing-function:cubic-bezier(.5,0,1,1)}70%{opacity:1;transform:none}85%{opacity:1;transform:translateY(-3%)}100%{opacity:1;transform:none}}}';
const html =
  '<div class="stage">\n<header class="head"><h2><span class="w">Dr.</span> <span class="w">Vinod</span> <span class="w">Kumar</span> <span class="w">Sirvi</span> <span class="w">M</span></h2><p class="role"><span class="w">Chief</span> <span class="w">Physiotherapist</span> <span class="w">&</span> <span class="w">Director</span></p></header>\n<figure class="pic"><img src="IMG" alt="Dr. Vinod Kumar Sirvi M"></figure>\n<div class="body">\n<p class="bio"><span class="w">With</span> <span class="w">postgraduate</span> <span class="w">specialization</span> <span class="w">in</span> <span class="w">Physiotherapy</span> <span class="w">(MPT)</span> <span class="w">and</span> <span class="w">advanced</span> <span class="w">certifications</span> <span class="w">in</span> <span class="w">Dry</span> <span class="w">Needling</span> <span class="w">(CSDN),</span> <span class="w">Orthopedic</span> <span class="w">&</span> <span class="w">Functional</span> <span class="w">Taping</span> <span class="w">(OFTT),</span> <span class="w">and</span> <span class="w">Instrument-Assisted</span> <span class="w">Soft</span> <span class="w">Tissue</span> <span class="w">Mobilization</span> <span class="w">(IASTM),</span> <span class="w">Dr.</span> <span class="w">Vinod</span> <span class="w">Kumar</span> <span class="w">Sirvi</span> <span class="w">M</span> <span class="w">delivers</span> <span class="w">evidence-based,</span> <span class="w">patient-first</span> <span class="w">rehabilitation</span> <span class="w">in</span> <span class="w">Mysuru.</span></p>\n<section><h3><span class="w">Qualifications</span></h3><div class="tags"><div class="tag tag-1"><strong>BPT</strong><span>Bachelor of Physiotherapy</span></div><div class="tag tag-2"><strong>MPT</strong><span>Master of Physiotherapy</span></div><div class="tag tag-3"><strong>CSDN</strong><span>Certification in Dry Needling</span></div><div class="tag tag-4"><strong>OFTT</strong><span>Orthopedic &amp; Functional Taping</span></div><div class="tag tag-5"><strong>IASTM</strong><span>Instrument-Assisted Soft Tissue Mobilization</span></div></div></section>\n</div></div>';

function run(root: HTMLElement) {
  const delay = (sel: string, start: number, step: number) =>
    root
      .querySelectorAll<HTMLElement>(sel)
      .forEach((e, i) => e.style.setProperty("--d", start + i * step + "s"));
  delay(".head .w", 0, 0.14);
  delay(".body .w", 2.3, 0.035);
  delay(".tag", 3.4, 0.15);
  root.classList.add("js");
  const io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        root.classList.add("on");
      } else {
        root.classList.remove("on");
      }
    },
    { threshold: 0.15 }
  );
  io.observe(root);
  return () => io.disconnect();
}

export function DoctorSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!ref.current) return;
    return run(ref.current);
  }, []);
  return (
    <section id="specialist">
      <style>{fonts + css}</style>
      <div
        ref={ref}
        className="di"
        dangerouslySetInnerHTML={{ __html: html.replace("IMG", doctor) }}
      />
    </section>
  );
}
