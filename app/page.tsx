
"use client";

import { useState } from "react";

const services = [
  {
    number: "01",
    title: "Website Design & Development",
    description:
      "Elegant, responsive websites designed to elevate your brand, engage visitors, and turn ideas into meaningful digital experiences.",
    detail: "DESIGN · DEVELOPMENT · RESPONSIVE",
  },
  {
    number: "02",
    title: "Custom Software",
    description:
      "Purpose-built digital applications that simplify operations, solve business challenges, and support future growth.",
    detail: "APPLICATIONS · SOLUTIONS · INNOVATION",
  },
  {
    number: "03",
    title: "Backend & API Development",
    description:
      "Reliable backend systems, secure integrations, and scalable technology built around your business needs.",
    detail: "DJANGO · APIS · DATABASES",
  },
  {
    number: "04",
    title: "Digital Experience & Strategy",
    description:
      "Thoughtful digital experiences that bring together creativity, usability, and technology to help brands move forward.",
    detail: "STRATEGY · EXPERIENCE · TECHNOLOGY",
  },
];

const projects = [
  {
    number: "01",
    name: "Maison Élise",
    category: "Luxury Fashion",
    description:
      "An elegant online experience concept for a premium fashion and lifestyle brand.",
    background: "bg-[#25231F]",
    label: "Timeless Style",
    subtitle: "FASHION · BEAUTY · ELEGANCE",
    labelColor: "text-[#D1B989]",
  },
  {
    number: "02",
    name: "The Modern Company",
    category: "Business Website",
    description:
      "A polished business website concept designed to build trust and communicate value.",
    background: "bg-[#DCD5C8]",
    label: "Business, Reimagined.",
    subtitle: "CLARITY · GROWTH · PURPOSE",
    labelColor: "text-[#A48652]",
  },
  {
    number: "03",
    name: "Cedarline Technologies",
    category: "Technology Platform",
    description:
      "A modern technology platform concept focused on clarity, innovation, and simplicity.",
    background: "bg-[#202B2A]",
    label: "Build What's Next.",
    subtitle: "INNOVATION · DIGITAL · TECHNOLOGY",
    labelColor: "text-[#D1B989]",
  },
];

export default function Home() {
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#F7F4ED] text-[#171916]">


{/* NAVIGATION */}
<nav className="relative flex items-center justify-between border-b border-[#DED8CC] px-6 py-6 md:px-16">
  <a href="#" className="text-xl font-semibold tracking-[0.18em]">
    CEDARLINE<span className="text-[#B69A68]">.</span>
    <span className="block text-[9px] tracking-[0.4em] text-stone-500">
      DIGITAL STUDIO
    </span>
  </a>

  {/* DESKTOP MENU */}
  <div className="hidden gap-7 text-sm md:flex">
    <a href="#services" className="transition hover:text-[#A48652]">Services</a>
    <a href="#portfolio" className="transition hover:text-[#A48652]">Portfolio</a>
    <a href="#about" className="transition hover:text-[#A48652]">About</a>
    <a href="#contact" className="transition hover:text-[#A48652]">Contact</a>
  </div>

  <a
    href="#contact"
    className="hidden bg-[#171916] px-6 py-3 text-xs tracking-wider text-white transition hover:bg-[#A48652] md:block"
  >
    LET'S TALK ↗
  </a>

  {/* MOBILE MENU BUTTON */}
  <button
    type="button"
    onClick={() => setIsMenuOpen(!isMenuOpen)}
    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
    aria-expanded={isMenuOpen}
    className="text-2xl text-[#171916] md:hidden"
  >
    {isMenuOpen ? "×" : "☰"}
  </button>

  {/* MOBILE MENU */}
  {isMenuOpen && (
    <div className="absolute left-0 top-full z-50 flex w-full flex-col gap-6 border-b border-[#DED8CC] bg-[#F7F4ED] px-6 py-8 text-sm shadow-lg md:hidden">
      <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
      <a href="#portfolio" onClick={() => setIsMenuOpen(false)}>Portfolio</a>
      <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
      <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
      <a
        href="#contact"
        onClick={() => setIsMenuOpen(false)}
        className="bg-[#171916] px-6 py-3 text-center text-xs tracking-wider text-white"
      >
        LET'S TALK ↗
      </a>
    </div>
  )}
</nav>


{/* HERO */}
<section className="px-6 py-20 md:px-16 md:py-36">
  <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">

    {/* LEFT CONTENT */}
    <div>
      <p className="mb-7 text-[10px] font-medium tracking-[0.4em] text-[#A48652]">
        INDEPENDENT DIGITAL AGENCY
      </p>

      <h1 className="font-serif text-5xl leading-[1.12] tracking-tight sm:text-6xl md:text-8xl">
        Digital ideas.
        <span className="block italic text-[#A48652]">
          Beautifully
        </span>
        realized.
      </h1>

      <p className="mt-8 max-w-lg text-base leading-8 text-stone-600 md:text-lg">
        We create thoughtful digital experiences, sophisticated
        websites, and innovative technology that help ambitious
        businesses move forward.
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <a
          href="#contact"
          className="bg-[#171916] px-8 py-4 text-center text-xs tracking-[0.18em] text-white transition duration-300 hover:bg-[#A48652]"
        >
          START A PROJECT ↗
        </a>

        <a
          href="#services"
          className="border border-[#B69A68] px-8 py-4 text-center text-xs tracking-[0.18em] transition duration-300 hover:bg-white"
        >
          EXPLORE OUR SERVICES
        </a>
      </div>

      <p className="mt-12 text-[10px] tracking-[0.3em] text-stone-400">
        STRATEGY · DESIGN · DEVELOPMENT
      </p>
    </div>

    {/* RIGHT FEATURE PANEL */}
    <div className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-[#20251F] p-8 text-center text-white sm:min-h-[480px] md:min-h-[560px] md:p-12">

      <div className="absolute inset-4 border border-[#B69A68]/40 md:inset-6" />

      <div className="absolute left-8 top-8 h-16 w-16 rounded-full border border-[#B69A68]/20" />

      <div className="relative">
        <p className="text-[10px] tracking-[0.4em] text-[#D1B989]">
          CEDARLINE DIGITAL STUDIO
        </p>

        <div className="mx-auto my-9 h-px w-20 bg-[#B69A68]" />

        <p className="font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
          Where vision
          <span className="block italic text-[#D1B989]">
            meets innovation.
          </span>
        </p>

        <p className="mt-8 text-[10px] tracking-[0.3em] text-stone-300">
          DESIGN · TECHNOLOGY · EXPERIENCE
        </p>
      </div>

      <div className="absolute bottom-8 right-8 text-xs tracking-widest text-[#D1B989]">
        EST. 2026
      </div>
    </div>

  </div>
</section>


{/* ABOUT */}
<section id="about" className="bg-[#F7F4ED] px-6 py-20 md:px-16 md:py-32">
  <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-center md:gap-20">
    <div>
      <p className="text-xs font-medium tracking-[0.35em] text-[#A48652]">
        ABOUT CEDARLINE
      </p>

      <h2 className="mt-6 font-serif text-4xl leading-tight text-[#171916] sm:text-5xl md:text-6xl">
        Technology with
        <span className="block italic text-[#A48652]">
          purpose and elegance.
        </span>
      </h2>

      <p className="mt-7 text-base leading-8 text-stone-600">
        Cedarline Digital Studio is an independent digital studio
        built around a simple belief: technology should be thoughtful,
        useful, and beautifully designed.
      </p>

      <p className="mt-5 text-base leading-8 text-stone-600">
        We bring together creativity, design, and software development
        to create digital solutions that help businesses communicate
        their value and grow with confidence.
      </p>

      <a
        href="#contact"
        className="mt-9 inline-block border-b border-[#A48652] pb-2 text-xs font-medium tracking-[0.2em] text-[#171916] transition hover:text-[#A48652]"
      >
        LET'S CREATE SOMETHING ↗
      </a>
    </div>

    <div className="relative bg-[#20251F] p-8 text-white sm:p-10 md:p-14">
      <div className="pointer-events-none absolute inset-3 border border-[#B69A68]/30" />

      <div className="relative">
        <p className="text-xs tracking-[0.35em] text-[#D1B989]">
          OUR PHILOSOPHY
        </p>

        <div className="mt-9 space-y-7">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl">
              01. Creativity
            </h3>
            <p className="mt-3 text-sm leading-7 text-stone-300">
              Ideas deserve thoughtful design and a distinctive identity.
            </p>
          </div>

          <div className="h-px bg-[#B69A68]/40" />

          <div>
            <h3 className="font-serif text-2xl sm:text-3xl">
              02. Innovation
            </h3>
            <p className="mt-3 text-sm leading-7 text-stone-300">
              We use technology to solve real problems and create new possibilities.
            </p>
          </div>

          <div className="h-px bg-[#B69A68]/40" />

          <div>
            <h3 className="font-serif text-2xl sm:text-3xl">
              03. Excellence
            </h3>
            <p className="mt-3 text-sm leading-7 text-stone-300">
              Every detail matters, from the first impression to the final experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


{/* SERVICES */}
<section id="services" className="bg-[#F7F4ED] px-6 py-24 md:px-16 md:py-32">
  <div className="mx-auto max-w-7xl">

    <p className="text-[10px] tracking-[0.4em] text-[#A48652]">
      WHAT WE DO
    </p>

    <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
      Thoughtful technology.
      <span className="block italic text-[#A48652]">
        Meaningful impact.
      </span>
    </h2>

    <p className="mt-7 max-w-xl text-base leading-8 text-stone-600">
      We combine creativity, strategy, and technology to create
      exceptional digital experiences for ambitious businesses.
    </p>

    <div className="mt-16 grid gap-6 md:grid-cols-2">
      {services.map((service) => (
        <article
          key={service.number}
          className="group border border-[#DED8CC] bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#B69A68] hover:shadow-xl md:p-12"
        >
          <div className="flex items-center justify-between border-b border-[#DED8CC] pb-6">
            <p className="text-xs tracking-[0.25em] text-[#A48652]">
              SERVICE {service.number}
            </p>
            <span className="text-xl text-[#B69A68] transition-transform duration-300 group-hover:translate-x-2">
              ↗
            </span>
          </div>

          <h3 className="mt-10 font-serif text-3xl leading-snug md:text-4xl">
            {service.title}
          </h3>

          <p className="mt-6 text-sm leading-8 text-stone-600">
            {service.description}
          </p>

          <p className="mt-8 text-[10px] tracking-[0.2em] text-[#A48652]">
            {service.detail}
          </p>

          <a
            href="#contact"
            className="mt-10 inline-block border-b border-[#B69A68] pb-2 text-xs tracking-[0.18em] transition-colors hover:text-[#A48652]"
          >
            DISCUSS YOUR PROJECT ↗
          </a>
        </article>
      ))}
    </div>

  </div>
</section>



{/* PORTFOLIO */}
<section id="portfolio" className="bg-white px-6 py-24 md:px-16 md:py-32">
  <div className="mx-auto max-w-7xl">

    <p className="text-[10px] tracking-[0.4em] text-[#A48652]">
      OUR CREATIVE DIRECTION
    </p>

    <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
      Digital experiences
      <span className="block italic text-[#A48652]">
        with distinction.
      </span>
    </h2>

    <p className="mt-7 max-w-2xl text-base leading-8 text-stone-600">
      A glimpse into the thoughtful design, refined aesthetics,
      and innovative digital experiences we aim to create.
    </p>

    <div className="mt-16 grid gap-8 md:grid-cols-3">
      {projects.map((project) => (
        <article
          key={project.number}
          className="group overflow-hidden border border-[#DED8CC] bg-[#F7F4ED] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
        >
          <div
            className={`relative flex h-72 items-center justify-center overflow-hidden p-8 ${project.background}`}
          >
            <div className="absolute inset-4 border border-[#B69A68]/50 transition-all duration-500 group-hover:inset-6" />

            <div className="relative w-full p-7 text-center">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#D1B989]">
                {project.name}
              </p>

              <p className="mt-8 font-serif text-3xl text-white md:text-4xl">
                {project.label}
              </p>

              <div className="mx-auto my-5 h-px w-12 bg-[#B69A68]" />

              <p className={`text-[9px] tracking-[0.2em] ${project.labelColor}`}>
                {project.subtitle}
              </p>
            </div>
          </div>

          <div className="p-8 md:p-9">
            <div className="flex items-center justify-between">
              <p className="text-[10px] tracking-[0.2em] text-[#A48652]">
                CONCEPT {project.number}
              </p>
              <span className="text-sm text-[#A48652]">↗</span>
            </div>

            <h3 className="mt-6 font-serif text-2xl">
              {project.category}
            </h3>

            <p className="mt-5 text-sm leading-7 text-stone-600">
              {project.description}
            </p>

            <a
              href="#contact"
              className="mt-8 inline-block border-b border-[#B69A68] pb-2 text-[10px] tracking-[0.18em] transition hover:text-[#A48652]"
            >
              CREATE A PROJECT LIKE THIS ↗
            </a>
          </div>
        </article>
      ))}
    </div>

    <p className="mt-10 text-xs leading-6 text-stone-500">
      These are illustrative concept projects, not completed client projects.
    </p>

  </div>
</section>



{/* CONTACT */}
<section id="contact" className="bg-[#20251F] px-6 py-24 text-white md:px-16 md:py-32">
  <div className="mx-auto max-w-5xl text-center">

    <p className="text-[10px] tracking-[0.4em] text-[#D1B989]">
      YOUR NEXT CHAPTER STARTS HERE
    </p>

    <h2 className="mt-8 font-serif text-4xl leading-tight sm:text-5xl md:text-7xl">
      Let's create something
      <span className="block italic text-[#D1B989]">
        extraordinary.
      </span>
    </h2>

    <p className="mx-auto mt-8 max-w-xl text-sm leading-8 text-stone-300 md:text-base">
      Have an idea, a business, or a project in mind?
      Tell us about it. We'd love to hear from you.
    </p>

    <div className="mx-auto mt-12 max-w-2xl border border-[#B69A68]/40 bg-[#171916]/50 p-6 text-left sm:p-10">

      <p className="mb-8 text-[10px] tracking-[0.3em] text-[#D1B989]">
        TELL US ABOUT YOUR PROJECT
      </p>

      <form
        className="space-y-6"
        onSubmit={async (e) => {
          e.preventDefault();

          const form = e.currentTarget;
          const formData = new FormData(form);

          setIsSubmitting(true);
          setFormMessage("");

          const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            service: formData.get("service"),
            message: formData.get("message"),
          };

          try {
            const response = await fetch(
  `${process.env.NEXT_PUBLIC_API_URL}/api/inquiries/`,
  {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
              }
            );

            const responseText = await response.text();

let result;

try {
  result = JSON.parse(responseText);
} catch {
  throw new Error(
    `Server returned a non-JSON response. HTTP status: ${response.status}. Please check the backend.`
  );
}

            if (!response.ok) {
              throw new Error(
                result.message || "Something went wrong."
              );
            }

            setFormMessage(
              "Thank you! Your inquiry was received."
            );
            form.reset();
          } catch (error) {
            setFormMessage(
              error instanceof Error
                ? error.message
                : "Unable to send your inquiry."
            );
          } finally {
            setIsSubmitting(false);
          }
        }}
      >

        <div>
          <label htmlFor="name" className="mb-3 block text-xs tracking-wider text-stone-300">
            YOUR NAME
          </label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Enter your name"
            required
            className="w-full border border-[#B69A68]/50 bg-transparent p-4 text-sm text-white placeholder:text-stone-500 outline-none transition focus:border-[#D1B989]"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-3 block text-xs tracking-wider text-stone-300">
            EMAIL ADDRESS
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            className="w-full border border-[#B69A68]/50 bg-transparent p-4 text-sm text-white placeholder:text-stone-500 outline-none transition focus:border-[#D1B989]"
          />
        </div>

        <div>
          <label htmlFor="service" className="mb-3 block text-xs tracking-wider text-stone-300">
            SERVICE OF INTEREST
          </label>
          <select
            id="service"
            name="service"
            required
            defaultValue=""
            className="w-full border border-[#B69A68]/50 bg-[#171916] p-4 text-sm text-white outline-none focus:border-[#D1B989]"
          >
            <option value="" disabled>Select a service</option>
            <option value="Website Design & Development">Website Design & Development</option>
            <option value="Custom Software">Custom Software</option>
            <option value="Backend & API Development">Backend & API Development</option>
            <option value="Digital Experience & Strategy">Digital Experience & Strategy</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="mb-3 block text-xs tracking-wider text-stone-300">
            TELL US ABOUT YOUR PROJECT
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Share your ideas and goals..."
            required
            className="w-full resize-y border border-[#B69A68]/50 bg-transparent p-4 text-sm text-white placeholder:text-stone-500 outline-none transition focus:border-[#D1B989]"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#B69A68] px-8 py-5 text-xs tracking-[0.2em] text-[#171916] transition duration-300 hover:bg-[#D1B989] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "SENDING..." : "SEND YOUR INQUIRY ↗"}
        </button>

        <p
          aria-live="polite"
          className="text-center text-sm text-[#D1B989]"
        >
          {formMessage}
        </p>
      </form>
    </div>

    <div className="mt-12">
      <p className="text-sm text-stone-300">
        Prefer email?{" "}
        <a
          href="mailto:melkam2490@gmail.com"
          className="text-[#D1B989] underline underline-offset-4 transition hover:text-white"
        >
          Contact our studio
        </a>
      </p>
    </div>

    <div className="mx-auto mt-16 h-px max-w-xs bg-[#B69A68]/40" />

    <p className="mt-8 text-[9px] tracking-[0.3em] text-stone-400">
      CREATIVITY · INNOVATION · EXCELLENCE
    </p>

  </div>
</section>

      {/* FOOTER */}
      <footer className="flex flex-col justify-between gap-4 bg-[#171916] px-6 py-8 text-xs text-stone-400 md:flex-row md:px-16">
        <p>© 2026 CEDARLINE DIGITAL STUDIO. ALL RIGHTS RESERVED.</p>
        <p>DESIGNED WITH PURPOSE. BUILT WITH INNOVATION.</p>
      </footer>
    </main>
  );
}
