
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Utensils,
  Apple,
  Heart,
  ClipboardCheck,
  CalendarDays,
  Activity,
  Sparkles,
  Gift,
  Leaf,
  Clock3,
} from "lucide-react";

import { IMAGES } from "@/data/site";

// ============================================
// CONFIGURATION
// ============================================

// WhatsApp number with country code, without +
// Example: 923001234567
const WHATSAPP_NUMBER = "YOUR_WHATSAPP_NUMBER";

const ORIGINAL_PRICE = 50;
const OFFER_PRICE = 19;

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi! I'm interested in the Mizaaj Reset 30-Day Challenge. Please share the registration and payment details."
)}`;

// ============================================
// PACKAGE CONTENTS
// ============================================

const FEATURES = [
  {
    icon: Utensils,
    title: "Personalised Meal Plan",
    description:
      "A 30-day meal plan based on your goals, preferences and daily routine.",
  },
  {
    icon: Apple,
    title: "Healthy Recipes",
    description:
      "Simple, delicious recipes made with practical everyday ingredients.",
  },
  {
    icon: Heart,
    title: "Healthy Food Swaps",
    description:
      "Enjoy your favourite foods with smarter, balanced alternatives.",
  },
  {
    icon: ClipboardCheck,
    title: "Daily Habit Tracker",
    description:
      "Track your meals, hydration, movement and everyday habits.",
  },
  {
    icon: CalendarDays,
    title: "Weekly Check-ins",
    description:
      "Regular progress reviews and guidance throughout the challenge.",
  },
  {
    icon: Activity,
    title: "Movement Guide",
    description:
      "Beginner-friendly activities to help you stay active.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Register",
    description:
      "Contact us on WhatsApp and complete your registration.",
  },
  {
    number: "02",
    title: "Get Your Plan",
    description:
      "Share your goals and preferences to receive your personalised plan.",
  },
  {
    number: "03",
    title: "Start Your Reset",
    description:
      "Follow your plan, track your habits and receive weekly guidance.",
  },
];

const FAQS = [
  {
    question: "What is included in the challenge?",
    answer:
      "The package includes your personalised 30-day meal plan, healthy recipes, food swaps, a daily habit tracker, weekly check-ins and a beginner-friendly movement guide.",
  },
  {
    question: "Is the meal plan personalised?",
    answer:
      "Yes. Your plan is prepared according to your goals, food preferences, daily routine and relevant dietary requirements.",
  },
  {
    question: "Do I have to stop eating my favourite foods?",
    answer:
      "No. Mizaaj Reset focuses on balance and mindful choices rather than extreme restrictions.",
  },
  {
    question: "How do I join?",
    answer:
      "Click the Join Now button to contact us on WhatsApp. Our team will guide you through registration and payment.",
  },
  {
    question: "Will I lose weight?",
    answer:
      "The challenge focuses on healthier eating and sustainable habits. Individual results vary, and specific weight-loss outcomes are not guaranteed.",
  },
];

// ============================================
// COUNTDOWN
// ============================================


// ============================================
// WEEKLY COUNTDOWN (PAKISTAN TIME)
// ============================================

function useWeeklyCountdown() {
  const getCountdown = () => {
    const now = new Date();

    // Read the current calendar date and time in Pakistan.
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Karachi",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      hourCycle: "h23",
    }).formatToParts(now);

    const values = Object.fromEntries(
      parts.map(({ type, value }) => [type, value])
    );

    const year = Number(values.year);
    const month = Number(values.month);
    const day = Number(values.day);

    // Calculate the next Sunday at 11:59:59 PM Pakistan time (UTC+5).
    const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
    const daysUntilSunday = (7 - weekday) % 7;

    let deadline = Date.UTC(
      year,
      month - 1,
      day + daysUntilSunday,
      18, // 11:59 PM in Pakistan is 6:59 PM UTC.
      59,
      59,
      999
    );

    // Once Sunday's deadline has passed, count down to the following Sunday.
    if (deadline <= now.getTime()) {
      deadline += 7 * 24 * 60 * 60 * 1000;
    }

    const totalSeconds = Math.max(
      0,
      Math.floor((deadline - now.getTime()) / 1000)
    );

    return {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
    };
  };

  const [countdown, setCountdown] = useState(getCountdown);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return countdown;
}

// ============================================
// SMALL COMPONENTS
// ============================================

function JoinButton({ children = "Join Now", light = false, className = "" }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] ${
        light
          ? "bg-white text-[#203C30] hover:bg-[#E9EFE3]"
          : "bg-[#294B39] text-white hover:bg-[#3D684C]"
      } ${className}`}
    >
      {children}
      <ArrowUpRight size={17} />
    </a>
  );
}

function FloatingCountdown({ countdown }) {
  const [showMobileOffer, setShowMobileOffer] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowMobileOffer(window.scrollY > 1000);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const units = [
    ["D", countdown.days],
    ["H", countdown.hours],
    ["M", countdown.minutes],
    ["S", countdown.seconds],
  ];

  return (
    <>
      {/* Desktop: horizontal floating offer card */}
      <aside
        aria-label="Mizaaj Reset weekly offer countdown"
        className="fixed bottom-6 right-6 z-[60] hidden w-[570px] max-w-[calc(100vw-3rem)] rounded-2xl border border-white/10 bg-[#203C30] p-4 text-white shadow-[0_12px_35px_rgba(20,45,32,0.28)] sm:block"
      >
        <div className="flex items-center gap-5">
          {/* Offer details on the left */}
          <div className="w-[205px] shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#D8C18A]">
                Mizaaj Reset
              </span>
              <span className="rounded-full bg-white/10 px-2 py-1 text-[9px] font-semibold text-white/80">
                WEEKLY OFFER
              </span>
            </div>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-serif text-3xl font-bold">$19</span>
              <span className="text-sm text-white/50 line-through">$50</span>
              <span className="text-[10px] font-bold text-[#D8C18A]">
                62% OFF
              </span>
            </div>

            <p className="mt-1 text-[10px] text-white/70">
              Weekly offer · Ends Sunday
            </p>
          </div>

          {/* Countdown and CTA on the right */}
          <div className="min-w-0 flex-1 border-l border-white/15 pl-5">
            <div className="grid grid-cols-4 gap-1.5">
              {units.map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-lg bg-white/10 py-2 text-center"
                >
                  <p className="text-lg font-bold tabular-nums">
                    {String(value).padStart(2, "0")}
                  </p>
                  <p className="text-[9px] text-white/60">{label}</p>
                </div>
              ))}
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex min-h-10 items-center justify-center rounded-lg bg-[#D8C18A] px-3 text-xs font-bold text-[#203C30] transition hover:bg-[#E8D5A8] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#203C30]"
            >
              Join Now <ArrowUpRight size={14} className="ml-1" />
            </a>
          </div>
        </div>
      </aside>

      {/* Mobile: floating offer card inspired by the compact reference design */}
      <aside
        aria-label="Mizaaj Reset weekly offer"
        className={`fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-[60] rounded-[22px] border border-white/10 bg-[#203C30] px-4 py-3 text-white shadow-[0_10px_32px_rgba(20,45,32,0.30)] transition-all duration-500 ease-out sm:hidden ${
          showMobileOffer
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-[calc(100%+1rem)] opacity-0"
        }`}
        aria-hidden={!showMobileOffer}
      >
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-[2rem] font-bold leading-none">$19</span>
              <span className="text-sm text-white/50 line-through">$50</span>
            </div>
            <div className="mt-2 flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium leading-none text-[#D8C18A] min-[360px]:text-xs">
              <Clock3 size={15} className="shrink-0" />
              <span className="tabular-nums">
                {countdown.days}d {String(countdown.hours).padStart(2, "0")}h{" "}
                {String(countdown.minutes).padStart(2, "0")}m{" "}
                {String(countdown.seconds).padStart(2, "0")}s
              </span>
            </div>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[58px] shrink-0 items-center justify-center gap-1.5 rounded-[18px] bg-[#D8C18A] px-4 text-sm font-bold text-[#203C30] transition hover:bg-[#E8D5A8] active:scale-[0.98] min-[390px]:px-6 min-[390px]:text-base"
          >
            Join Now <ArrowUpRight size={17} />
          </a>
        </div>
      </aside>
    </>
  );
}

// ============================================
// MAIN PAGE
// ============================================

export default function MizaajResetPage() {
  const [openFaq, setOpenFaq] = useState(0);

  const countdown = useWeeklyCountdown();
  const currentPrice = OFFER_PRICE;
  const offerExpired = false;

  const discount = Math.round(
    ((ORIGINAL_PRICE - OFFER_PRICE) / ORIGINAL_PRICE) * 100
  );

  return (
    <>
      <Helmet>
        <title>
          Mizaaj Reset – 30-Day Challenge for $19 | Meal Mizaaj
        </title>

        <meta
          name="description"
          content="Get your personalised 30-day nutrition plan, healthy recipes, habit tracker and weekly guidance with Mizaaj Reset. Special offer: $19 instead of $50."
        />

        <meta
          property="og:title"
          content="Mizaaj Reset – 30-Day Challenge"
        />

        <meta
          property="og:description"
          content="Your food. Your rhythm. Your reset. Join Mizaaj Reset for $19."
        />

        <meta property="og:type" content="website" />
      </Helmet>

      {/* ==================================
          1. SALES HERO
      ================================== */}

      <section className="overflow-hidden bg-[#F4F5EF]">
        <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 pb-12 pt-24 md:px-8 md:pb-20 md:pt-32 lg:grid-cols-2 lg:gap-16">
          {/* Left: Sales copy */}

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D8DFD2] bg-white px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#42634A]">
              <Sparkles size={13} />
              Limited-Time Special Offer
            </span>

            <h1 className="mt-6 font-serif text-[2.9rem] font-semibold leading-[1.05] tracking-tight text-[#203C30] sm:text-6xl">
              Mizaaj <span className="text-[#66866A]">Reset.</span>
            </h1>

            <p className="mt-3 font-serif text-xl text-[#526A57] sm:text-2xl">
              Your 30-day journey to healthier habits.
            </p>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#707B71] sm:text-base">
              Get a personalised meal plan, healthy recipes and practical
              guidance to build a healthier routine without giving up
              the foods you love.
            </p>

            {/* Sale price */}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="font-serif text-5xl font-bold text-[#203C30]">
                ${currentPrice}
              </span>

              {!offerExpired && (
                <>
                  <span className="text-xl text-[#8B948B] line-through">
                    $50
                  </span>

                  <span className="rounded-full bg-[#DCE9D8] px-3 py-1.5 text-[10px] font-bold text-[#365E3D]">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            {!offerExpired && (
              <p className="mt-1 text-xs font-medium text-[#65806A]">
                One-time payment · No subscription
              </p>
            )}

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {!offerExpired && (
                <JoinButton className="w-full sm:w-auto">
                  Get the Challenge
                </JoinButton>
              )}

              {offerExpired && (
                <JoinButton className="w-full sm:w-auto">
                  Contact Us
                </JoinButton>
              )}
            </div>

<div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-[#68776A]">
              <span className="flex items-center gap-1.5">
                <Check size={14} className="text-[#63866A]" />
                Personalised plan
              </span>
              <span className="flex items-center gap-1.5">
                <Check size={14} className="text-[#63866A]" />
                30 days
              </span>
              <span className="flex items-center gap-1.5">
                <Check size={14} className="text-[#63866A]" />
                Weekly guidance
              </span>
            </div>
          </div>

          {/* Right: Product offer card */}

          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="overflow-hidden rounded-3xl border border-[#E4E8DE] bg-white shadow-[0_20px_60px_rgba(32,60,48,0.12)]">
              <div className="relative h-[240px] sm:h-[310px]">
                <img
                  src="/hero.jpg"
                  alt="Fresh healthy food and balanced meals"
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#203C30]/80 to-transparent" />

                <div className="absolute bottom-5 left-5">
                  <span className="rounded-full bg-[#D8C18A] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[#203C30]">
                    Mizaaj Reset
                  </span>
                  <h2 className="mt-3 font-serif text-3xl font-semibold text-white">
                    30 Days. A Fresh Start.
                  </h2>
                </div>
              </div>

              <div className="p-5 sm:p-7">
                <div className="flex items-center justify-between border-b border-[#E8EBE4] pb-4">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#203C30]">
                      Your package includes
                    </h3>
                    <p className="mt-1 text-xs text-[#859087]">
                      Everything you need for 30 days
                    </p>
                  </div>
                  <Gift size={25} className="text-[#69876A]" />
                </div>

                <div className="mt-5 space-y-3">
                  {[
                    "Personalised 30-day meal plan",
                    "Healthy recipes and food swaps",
                    "Daily habit tracker",
                    "Weekly check-ins",
                    "Beginner-friendly movement guide",
                    "Progress review",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#405345]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E9EFE4] text-[#4E7652]">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-[#E8EBE4] pt-5">
                  <JoinButton className="w-full">
                    Join the Challenge
                  </JoinButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================
          2. WHAT'S INCLUDED
      ================================== */}

      <section
        id="included"
        className="scroll-mt-20 bg-white px-5 py-14 md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#66866A]">
              Your package
            </p>

            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#203C30] sm:text-4xl">
              Everything you need. All in one package.
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#7B857C]">
              Practical tools and personalised guidance to help you
              build healthier everyday habits.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex gap-4 rounded-2xl border border-[#E8EBE4] bg-[#FAFBF8] p-5 transition hover:border-[#B9CBB6] hover:bg-[#F4F7F1] sm:p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8EFE3] text-[#42634A]">
                  <Icon size={21} />
                </span>

                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#203C30]">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#778278]">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9 text-center">
            <JoinButton>
              Join the Challenge
            </JoinButton>
          </div>
        </div>
      </section>

      {/* ==================================
          3. HOW IT WORKS
      ================================== */}

      <section className="bg-[#F2F4ED] px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#66866A]">
              Getting started
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#203C30] sm:text-4xl">
              Three simple steps.
            </h2>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[#E3E8DE] bg-white p-6"
              >
                <span className="font-serif text-4xl text-[#BBA873]">
                  {step.number}
                </span>

                <h3 className="mt-4 font-serif text-xl font-semibold text-[#203C30]">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#778278]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================
          4. FAQ
      ================================== */}

      <section className="bg-white px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#66866A]">
              Frequently asked questions
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#203C30] sm:text-4xl">
              Got questions?
            </h2>
          </div>

          <div className="mt-8 divide-y divide-[#E8EBE4]">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-serif text-base font-semibold text-[#203C30] sm:text-lg">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                        isOpen
                          ? "rotate-180 bg-[#294B39] text-white"
                          : "bg-[#EDF1E9] text-[#294B39]"
                      }`}
                    >
                      <ChevronDown size={17} />
                    </span>
                  </button>

                  {isOpen && (
                    <p className="max-w-2xl pt-4 pr-8 text-sm leading-7 text-[#778278]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================
          5. FINAL OFFER
      ================================== */}

      <section className="bg-white px-5 pb-20 pt-4 md:px-8 md:pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#203C30] px-6 py-12 text-center sm:px-12 sm:py-14">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-[#D8C18A]">
            <Leaf size={23} />
          </span>

          <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D8C18A]">
            Your healthier start
          </p>

          <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
            Ready for your Mizaaj Reset?
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-white/65">
            Start your 30-day journey with a personalised plan and
            practical guidance.
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="font-serif text-5xl font-bold text-white">
              ${currentPrice}
            </span>
            {!offerExpired && (
              <span className="text-lg text-white/50 line-through">
                $50
              </span>
            )}
          </div>

          <JoinButton light className="mt-6 w-full sm:w-auto sm:min-w-[240px]">
            Join the Challenge
          </JoinButton>

          <p className="mt-4 text-[10px] text-white/45">
            Contact us on WhatsApp for registration and payment details.
          </p>
        </div>
      </section>

      {/* Floating weekly offer countdown */}
      <FloatingCountdown countdown={countdown} />
    </>
  );
}
