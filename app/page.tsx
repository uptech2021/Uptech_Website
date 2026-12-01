"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LatestNotice from "@/components/LatestNotice";
import OurlimeShowcase from "@/components/OurlimeShowcase";
import MeetLimey from "@/components/limey/MeetLimey";
import OurlimeGallery from "@/components/OurlimeGallery";
import { LimeSlice, LimeyBackdrop, LimeyMascot } from "@/components/limey/Limey";
import ourlimeLogo from "@/public/ourlime/brand/ourlime-logo.png";
import { useReveal } from "@/hooks/useReveal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import whatsappImg from "@/public/images/whatsapp.svg";
import instagramImg from "@/public/images/instagram.svg";
import linkedinImg from "@/public/images/linkedin.svg";
import facebookImg from "@/public/images/facebook.svg";


export default function Home() {
  useReveal();
  const form = useRef<HTMLFormElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_KEY;

    if (!serviceId || !templateId || !publicKey) {
      toast.error("Email setup is missing. Please contact UpTech directly.");
      return;
    }

    setIsLoading(true);
    emailjs.sendForm(serviceId, templateId, form.current, publicKey)
      .then(() => {
        toast.success("Thanks for reaching out! We'll get back to you soon!");
        form.current?.reset();
      })
      .catch(() => toast.error("Error sending email. Please try again."))
      .finally(() => setIsLoading(false));
  };

  return (
    <>
      <Header />
      <LatestNotice />

      {/* HERO */}
      <section className="hero-aura relative overflow-hidden text-white" style={{ background: "var(--field)" }} id="home">
        <LimeyBackdrop />
        <div className="relative z-[2] max-w-[1200px] mx-auto px-7 grid grid-cols-1 lg:grid-cols-[1.02fr_.98fr] gap-12 items-center pt-20 pb-[84px]">
          <div>
            <p style={{ "--d": "0s" } as React.CSSProperties} className="limey-rise inline-flex items-center gap-2 rounded-full bg-white/12 border border-white/25 py-1.5 pl-1.5 pr-4 font-extrabold text-[.8rem] tracking-[.14em] uppercase">
              <span className="grid size-7 place-items-center rounded-full bg-white p-0.5"><Image src={ourlimeLogo} alt="" width={24} height={24} className="h-6 w-6 object-contain" /></span>
              <span><span className="text-lime-zest">Ourlime</span> · built by UpTech</span>
            </p>
            <h1 style={{ "--d": ".12s" } as React.CSSProperties} className="limey-rise text-[clamp(2.3rem,4.4vw,3.7rem)] my-[18px] mb-[22px] max-w-[16ch]">
              One place for Trinidad and Tobago to <span className="relative whitespace-nowrap text-lime-zest">connect<svg className="absolute -bottom-2 left-0 h-3 w-full" viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true"><path className="limey-draw" d="M2 8 C 30 2, 60 12, 118 4" stroke="#a3e635" strokeWidth="4" fill="none" strokeLinecap="round" /></svg></span>, shop, learn and play.
            </h1>
            <p style={{ "--d": ".24s" } as React.CSSProperties} className="limey-rise text-[1.15rem] text-on-blue max-w-[34rem] mb-[30px] leading-[1.6]">Ourlime is a free community app made right here at home. Meet people who like what you like, buy from local sellers, take online courses, plan projects with your team, and play Trini games, all in one place.</p>
            <div style={{ "--d": ".36s" } as React.CSSProperties} className="limey-rise flex gap-3.5 flex-wrap">
              <a href="https://ourlime.com/register" className="limey-squeeze limey-shineinline-flex items-center gap-2 font-extrabold text-base py-[.92rem] px-[1.6rem] rounded-full bg-lime text-white shadow-glow-lime hover:bg-lime-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-zest whitespace-nowrap">
                <LimeSlice size={22} /> Join Ourlime free
              </a>
              <a href="#ourlime" className="limey-squeeze inline-flex items-center gap-2 font-extrabold text-base py-[.92rem] px-[1.6rem] rounded-full bg-transparent text-white border-[1.5px] border-white/45 hover:bg-white hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white whitespace-nowrap">Take the tour</a>
            </div>
            <div style={{ "--d": ".48s" } as React.CSSProperties} className="limey-rise flex flex-wrap gap-[34px] mt-10 pt-7 border-t border-white/20 max-sm:gap-[22px] max-sm:flex-col max-sm:items-start">
              <div><div className="text-[1.7rem] font-black text-lime-zest tracking-tight">Free</div><div className="text-[.82rem] text-on-blue font-semibold tracking-[.02em]">To join and use</div></div>
              <div><div className="text-[1.7rem] font-black text-lime-zest tracking-tight">Local</div><div className="text-[.82rem] text-on-blue font-semibold tracking-[.02em]">Made in Trinidad &amp; Tobago</div></div>
              <div><div className="text-[1.7rem] font-black text-lime-zest tracking-tight">All-in-one</div><div className="text-[.82rem] text-on-blue font-semibold tracking-[.02em]">Shop · Learn · Play</div></div>
            </div>
          </div>
          <div style={{ "--d": ".2s" } as React.CSSProperties} className="limey-rise relative lg:order-none order-[-1] lg:pr-6">
            <div className="limey-float-a overflow-hidden rounded-[26px] border-4 border-white/90 bg-white shadow-card-lg">
              <Image src="/ourlime/gallery/ehub-1.webp" alt="Ourlime E-Hub: find products from businesses across Trinidad and Tobago" width={1200} height={900} priority sizes="(min-width: 1024px) 560px, 100vw" className="h-auto w-full" />
            </div>
            <div className="limey-float-b absolute -bottom-8 -left-5 w-[44%] overflow-hidden rounded-[20px] border-4 border-white bg-white shadow-card max-sm:hidden">
              <Image src="/ourlime/hero-market.webp" alt="Ourlime Market: four ways to connect" width={1200} height={900} sizes="(min-width: 1024px) 240px, 40vw" className="h-auto w-full" />
            </div>
            <LimeyMascot className="absolute -right-6 -top-16 w-[30%] max-w-[170px] max-sm:-top-10 max-sm:w-[26%]" sizes="170px" />
            <div className="limey-wave absolute -top-6 right-[24%] rounded-2xl rounded-br-sm bg-white px-3 py-1.5 text-sm font-extrabold text-lime-deep shadow-card max-sm:hidden">Leh we lime! 👋</div>
          </div>
        </div>
        <svg className="block w-full h-auto -mt-px" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,70 L0,34 C240,2 480,2 720,22 C960,42 1200,42 1440,18 L1440,70 Z" fill="#FFFFFF" />
        </svg>
      </section>

      <MeetLimey />

      <OurlimeShowcase />

      <OurlimeGallery />

      {/* CONTACT */}
      <section className="py-[88px] max-sm:py-[60px] bg-mist" id="contact">
        <div className="max-w-[1200px] mx-auto px-7">
          <div className="grid grid-cols-1 lg:grid-cols-[.92fr_1.08fr] rounded-card overflow-hidden shadow-card-lg bg-white border border-line reveal">
            <div className="p-[46px_44px] max-sm:p-[30px_24px]">
              <h2 className="text-[1.9rem] mb-2">Contact Us</h2>
              <p className="text-ink-soft mb-[30px]">Questions about Ourlime? We&apos;re here to help.</p>
              <div className="mb-[22px]">
                <div className="text-[.76rem] font-extrabold tracking-[.1em] uppercase text-brand mb-[5px]">Email</div>
                <div className="font-semibold text-[1.02rem]"><a href="mailto:uptechincorp@gmail.com">uptechincorp@gmail.com</a></div>
              </div>
              <div className="mb-[22px]">
                <div className="text-[.76rem] font-extrabold tracking-[.1em] uppercase text-brand mb-[5px]">Call or WhatsApp</div>
                <div className="font-semibold text-[1.02rem]">1-868-710-4296</div>
              </div>
              <div className="flex gap-3 mt-[30px]">
                {[
                  { href: "https://wa.me/18687104296", label: "WhatsApp", img: whatsappImg },
                  { href: "https://www.instagram.com/OurlimeTT/", label: "Instagram", img: instagramImg },
                  { href: "https://www.linkedin.com/in/uptechincorp/", label: "LinkedIn", img: linkedinImg },
                  { href: "https://www.facebook.com/OurlimeTT", label: "Facebook", img: facebookImg },
                ].map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label} className="w-11 h-11 rounded-xl bg-mist grid place-items-center transition-all duration-[180ms] border border-line hover:bg-brand hover:-translate-y-[3px] group">
                    <Image src={s.img} alt={s.label} width={20} height={20} className="w-5 h-5 group-hover:brightness-0 group-hover:invert" style={{ width: "auto", height: "auto" }} />
                  </a>
                ))}
              </div>
            </div>
            <form className="bg-navy p-[46px_44px] max-sm:p-[30px_24px] text-white" ref={form} onSubmit={sendEmail}>
              <h3 className="text-[1.3rem] mb-6">Leave us a message and we&apos;ll get back to you.</h3>
              <div className="grid grid-cols-2 gap-3.5 mb-[18px]">
                <div>
                  <label className="block text-[.82rem] font-semibold text-on-blue mb-[7px]">First name</label>
                  <input type="text" name="user_firstname" placeholder="Jane" className="field-input" />
                </div>
                <div>
                  <label className="block text-[.82rem] font-semibold text-on-blue mb-[7px]">Last name</label>
                  <input type="text" name="user_lastname" placeholder="Doe" className="field-input" />
                </div>
              </div>
              <div className="mb-[18px]">
                <label className="block text-[.82rem] font-semibold text-on-blue mb-[7px]">Email</label>
                <input type="email" name="user_email" placeholder="jane@email.com" className="field-input" />
              </div>
              <div className="mb-[18px]">
                <label className="block text-[.82rem] font-semibold text-on-blue mb-[7px]">Comment</label>
                <textarea rows={4} name="message" placeholder="How can we help?" className="field-input" />
              </div>
              <button type="submit" disabled={isLoading} className="w-full justify-center inline-flex items-center gap-2 font-extrabold text-base py-[.92rem] px-[1.6rem] rounded-full bg-accent text-accent-ink shadow-glow cursor-pointer border-0 transition-[transform,box-shadow,background] duration-[180ms] hover:bg-accent-deep hover:-translate-y-0.5 active:translate-y-[1px] whitespace-nowrap">
                {isLoading ? "Sending..." : "Submit"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
      <ToastContainer />
    </>
  );
}
