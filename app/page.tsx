import { SiteHeader } from "./components/site-header";
import { ContactForm } from "./components/contact-form";

const services = [
  {
    number: "01",
    title: "Custom software",
    description: "Purpose-built web platforms and business applications shaped around the way your organisation actually works.",
    tags: ["Web applications", "Business systems", "Platform modernisation"],
  },
  {
    number: "02",
    title: "AI & automation",
    description: "Practical AI assistants and automated workflows that reduce repetitive work and help teams make better use of information.",
    tags: ["AI assistants", "Workflow automation", "Computer vision"],
  },
  {
    number: "03",
    title: "Digital products",
    description: "From first product architecture to launch-ready interfaces, we turn useful ideas into reliable digital experiences.",
    tags: ["Product strategy", "UI engineering", "Cloud applications"],
  },
  {
    number: "04",
    title: "Systems integration",
    description: "Connect the tools, services and data your business relies on through carefully designed APIs and integrations.",
    tags: ["API development", "Payment integrations", "Data workflows"],
  },
];

const products = [
  {
    index: "01 / HOSPITALITY",
    name: "iHotel",
    status: "Live platform",
    description: "Hotel and restaurant operations in one workspace, including room workflows, staff tools, QR menus and stock visibility.",
    href: "https://ihotel.melyqratech.site/",
    action: "Explore iHotel",
    screenshot: "/project-screenshots/ihotel-guest-menu.png",
    screenshotAlt: "iHotel guest menu screen for Table A1, showing demonstration dishes and prices.",
    screenshotCaption: "Guest menu · demonstration data",
  },
  {
    index: "02 / PERSONAL AI",
    name: "Megan AI",
    status: "Protected workspace",
    description: "A personal AI assistant designed to help research, prepare work and coordinate connected workflows with user control.",
    href: "https://megan.melyqratech.site/",
    action: "Meet Megan",
    screenshot: null,
    previewTitle: "Protected workspace",
    previewText: "Open Megan AI to sign in and view the live application.",
  },
  {
    index: "03 / CUSTOMER OPERATIONS",
    name: "MCRM",
    status: "Protected workspace",
    description: "A customer messaging and relationship workspace for managing conversations, contacts, team handovers and follow-ups.",
    href: "https://mcrm.melyqratech.site/",
    action: "Explore MCRM",
    screenshot: null,
    previewTitle: "Protected workspace",
    previewText: "Open MCRM to sign in and view the live application.",
  },
  {
    index: "04 / SECURITY ANALYTICS",
    name: "Melyqra Guard",
    status: "Platform in development",
    description: "AI-assisted CCTV monitoring, perimeter intelligence, camera health alerts and incident workflows for homes, estates and commercial premises.",
    href: "https://melyqraguard.melyqratech.site/",
    action: "Explore Melyqra Guard",
    screenshot: null,
    previewTitle: "AI security analytics",
    previewText: "Explore the Melyqra Guard platform for camera monitoring and security incident workflows.",
  },
];

function Arrow() {
  return <span aria-hidden="true" className="text-base">↗</span>;
}

export default function HomePage() {
  return (
    <div className="relative isolate min-h-screen">
      <div className="site-video-background fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          aria-label="Nairobi cinematic drone footage"
        >
          <source
            src="https://raw.githubusercontent.com/blue-sagan/melyqra-main/main/NAIROBI%20CINEMATIC%20DRONE%20SHOT%2C%20Shot%20on%20DJI%20MAVIC%203%20CLASSIC.mp4"
            type="video/mp4"
          />
        </video>
      </div>
      <div className="relative z-10">
      <a href="#main" className="focus-ring sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-lime focus:px-4 focus:py-3">Skip to content</a>
      <SiteHeader />

      <main id="main">
        <section id="top" className="relative overflow-hidden border-b border-[#29483d] bg-[#0b211a]/35">
          <div className="container-shell relative z-10 grid min-h-[680px] items-center gap-12 py-20 lg:grid-cols-[1.03fr_.97fr] lg:py-24">
            <div className="max-w-[650px]">
              <p className="eyebrow text-white">Independent technology company · Kenya</p>
              <h1 className="display-title mt-7 max-w-[680px] text-[clamp(3.6rem,7.6vw,6.7rem)] font-semibold">
                We build the <span className="text-white">systems</span> that move business forward.
              </h1>
              <p className="mt-7 max-w-[530px] text-[16px] leading-8 text-white/80 sm:text-[18px]">
                Melyqra Tech designs and engineers custom software, AI-powered workflows and digital products for organisations ready to do more with technology.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href="#contact" className="button-dark focus-ring">Start a project <Arrow /></a>
                <a href="#products" className="button-outline hero-outline focus-ring">Explore our products <span aria-hidden="true">↓</span></a>
              </div>
              <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/20 pt-5 text-[11px] font-semibold uppercase tracking-[.12em] text-white/65">
                <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-white" /> Nairobi, Kenya</span>
                <span>Built for Africa and beyond</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[570px] border border-white/25 bg-[#0b211a]/70 p-6 text-white shadow-[0_30px_80px_rgba(0,0,0,.24)] backdrop-blur-sm sm:p-8">
              <div className="flex items-center justify-between border-b border-white/20 pb-5">
                <p className="text-[10px] font-bold uppercase tracking-[.16em] text-lime">What we build</p>
                <span className="text-[10px] font-semibold tracking-[.14em] text-white/55">01 — 03</span>
              </div>
              <div className="mt-3">
                {[
                  ["01", "Software that fits the work", "Digital platforms and business systems built around real operations."],
                  ["02", "AI that assists people", "Useful assistants, automation and computer vision."],
                  ["03", "Products made to evolve", "Reliable interfaces, integrations and cloud applications."],
                ].map(([number, title, description]) => (
                  <div key={number} className="grid gap-3 border-b border-white/15 py-5 sm:grid-cols-[42px_1fr]">
                    <span className="pt-1 text-[10px] font-bold tracking-widest text-lime">{number}</span>
                    <div><p className="text-lg font-semibold tracking-tight">{title}</p><p className="mt-2 max-w-[390px] text-sm leading-6 text-white/65">{description}</p></div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[10px] font-semibold uppercase tracking-[.14em] text-white/55">Designed and engineered in Nairobi, Kenya</p>
            </div>
          </div>
        </section>

        <section id="services" className="section-pad">
          <div className="container-shell">
            <div className="grid gap-7 md:grid-cols-[.85fr_1.15fr] md:items-end">
              <div><p className="eyebrow">What we do</p><h2 className="display-title mt-5 text-5xl font-semibold sm:text-6xl">Engineering for the work that matters.</h2></div>
              <p className="max-w-[510px] pb-1 text-sm leading-7 text-muted md:justify-self-end">We bring product thinking, software engineering and practical AI together to solve operational challenges — from the first architecture decision to the experience people use every day.</p>
            </div>
            <div className="mt-14 grid border-y border-line sm:grid-cols-2">
              {services.map((service) => (
                <article key={service.number} className="border-b border-line py-8 sm:px-7 sm:py-9 [&:nth-child(odd)]:sm:border-r [&:nth-child(even)]:sm:pl-10 [&:nth-last-child(-n+2)]:sm:border-b-0 [&:first-child]:sm:pl-0">
                  <div className="flex items-center justify-between"><span className="text-[10px] font-bold tracking-[.16em] text-[#7e8b80]">{service.number}</span><span className="text-xl text-forest" aria-hidden="true">↗</span></div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-[-.04em]">{service.title}</h3>
                  <p className="mt-3 max-w-[430px] text-sm leading-7 text-muted">{service.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">{service.tags.map((tag) => <span key={tag} className="border border-line px-3 py-1.5 text-[10px] font-semibold text-[#536158]">{tag}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="products" className="section-pad bg-[#eaece5]/86">
          <div className="container-shell">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-[650px]"><p className="eyebrow">Built and operated by us</p><h2 className="display-title mt-5 text-5xl font-semibold sm:text-6xl">Products made for real-world work.</h2></div>
              <p className="max-w-[340px] text-sm leading-7 text-muted">We build our own products alongside client solutions. Each one starts with a practical problem and grows through engineering and feedback.</p>
            </div>
            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              {products.map((product) => (
                <article key={product.name} className="product-card flex flex-col border border-[#d1d8ce] bg-[#f8f8f4] p-4 sm:p-5">
                  <div className="relative aspect-[16/10] overflow-hidden border border-[#d1d8ce] bg-[#e9eee7]">
                    {product.screenshot ? (
                      <>
                        <img
                          src={product.screenshot}
                          alt={product.screenshotAlt}
                          width={1280}
                          height={720}
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                        <span className="absolute bottom-3 left-3 bg-[#102d25]/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.12em] text-white">{product.screenshotCaption}</span>
                      </>
                    ) : (
                      <div className="flex h-full flex-col justify-between p-6 text-forest">
                        <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[.14em] text-[#6a786d]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#b89a59]" />
                          {product.previewTitle}
                        </div>
                        <div>
                          <p className="text-2xl font-semibold tracking-[-.04em]">{product.name}</p>
                          <p className="mt-2 max-w-[250px] text-sm leading-6 text-muted">{product.previewText}</p>
                        </div>
                        <span className="text-[9px] font-bold uppercase tracking-[.13em] text-[#6a786d]">Sign-in access</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3"><span className="text-[9px] font-bold uppercase tracking-[.13em] text-muted">{product.status}</span><span className="h-1.5 w-1.5 rounded-full bg-[#80a66b]" /></div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-.045em]">{product.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-muted">{product.description}</p>
                  <a href={product.href} target="_blank" rel="noopener noreferrer" className="focus-ring mt-7 flex items-center justify-between border-t border-line pt-4 text-xs font-bold text-forest">{product.action}<Arrow /></a>
                </article>
              ))}
            </div>

            <article className="mt-4 grid gap-5 border border-[#cbd4c7] bg-[#173e32] p-6 text-white sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
              <div><div className="flex flex-wrap items-center gap-3"><span className="text-[9px] font-bold uppercase tracking-[.16em] text-lime">In development</span><span className="h-px w-8 bg-white/30" /><span className="text-[9px] font-semibold uppercase tracking-[.13em] text-white/55">AI security analytics · CCTV operations</span></div><h3 className="mt-4 text-2xl font-semibold tracking-[-.04em]">Melyqra Guard</h3><p className="mt-2 max-w-[670px] text-sm leading-7 text-white/70">An AI security analytics platform in development, designed to add intelligent incident detection, escalation and staff attendance workflows to existing camera infrastructure.</p><a href="https://melyqraguard.melyqratech.site/" target="_blank" rel="noopener noreferrer" className="focus-ring mt-5 inline-flex items-center gap-2 text-xs font-bold text-lime underline underline-offset-4">Explore Melyqra Guard <Arrow /></a></div>
              <span className="text-4xl font-semibold tracking-[-.08em] text-lime" aria-hidden="true">MG<span className="text-white/40">/AI</span></span>
            </article>
          </div>
        </section>

        <section id="approach" className="section-pad">
          <div className="container-shell">
            <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
              <div><p className="eyebrow">How we work</p><h2 className="display-title mt-5 text-5xl font-semibold sm:text-6xl">Clear thinking. Careful engineering.</h2><p className="mt-6 max-w-[390px] text-sm leading-7 text-muted">Good technology is not measured by how complicated it looks. It is measured by how reliably it solves the problem.</p></div>
              <div className="border-t border-line">
                {[
                  ["01", "Understand the work", "We learn the context, constraints and outcome before choosing a technology or writing code."],
                  ["02", "Design the right system", "We shape the product experience, architecture and delivery plan around the actual requirements."],
                  ["03", "Build and validate", "We develop in clear increments, test critical paths and refine the experience against real use cases."],
                  ["04", "Launch and improve", "We deploy, monitor and keep improving the product as the business and its needs evolve."],
                ].map(([number, title, description]) => (
                  <div key={number} className="grid gap-3 border-b border-line py-7 sm:grid-cols-[54px_1fr] sm:gap-5">
                    <span className="pt-1 text-[10px] font-bold tracking-[.14em] text-[#7e8b80]">{number}</span>
                    <div><h3 className="text-xl font-semibold tracking-[-.035em]">{title}</h3><p className="mt-2 max-w-[570px] text-sm leading-7 text-muted">{description}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="bg-forest/86 py-20 text-white sm:py-24">
          <div className="container-shell grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div><p className="eyebrow text-lime">About Melyqra Tech</p><h2 className="display-title mt-5 max-w-[680px] text-5xl font-semibold sm:text-6xl">Independent by nature. Collaborative by design.</h2></div>
            <div><p className="text-base leading-8 text-white/75">Melyqra Tech is an independent technology company based in Nairobi, Kenya. We create software and digital systems that help organisations improve how they operate, serve customers and grow.</p><p className="mt-5 text-sm leading-7 text-white/60">We combine hands-on product development with practical engineering — staying close to the problem, the people using the solution and the outcomes that matter.</p><div className="mt-8 flex flex-wrap gap-3"><span className="border border-white/20 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-white/70">Nairobi, Kenya</span><span className="border border-white/20 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-white/70">Africa-focused</span><span className="border border-white/20 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-white/70">Product-led engineering</span></div></div>
          </div>
        </section>

        <section id="contact" className="section-pad">
          <div className="container-shell grid gap-12 lg:grid-cols-[.82fr_1.18fr]">
            <div><p className="eyebrow">Let's work together</p><h2 className="display-title mt-5 text-5xl font-semibold sm:text-6xl">Have a problem worth solving?</h2><p className="mt-6 max-w-[410px] text-sm leading-7 text-muted">Tell us what you are working on. We will help you explore the right approach and the next practical step.</p>
              <div className="mt-9 border-t border-line pt-6">
                <p className="text-[10px] font-bold uppercase tracking-[.14em] text-muted">Talk to our team</p>
                <a href="https://wa.me/254747325843" target="_blank" rel="noopener noreferrer" className="focus-ring mt-3 inline-flex items-center gap-2 text-lg font-semibold text-forest">WhatsApp <Arrow /></a>
                <p className="mt-5 text-[10px] font-bold uppercase tracking-[.14em] text-muted">Support and enquiries</p>
                <a href="mailto:support@melyqratech.site" className="focus-ring mt-2 inline-block text-sm font-semibold text-forest underline decoration-[#aab7a9] underline-offset-4">support@melyqratech.site</a>
              </div>
            </div>
            <div className="border border-line bg-white p-5 sm:p-8"><ContactForm /></div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-[#eaece5]/86 py-8">
        <div className="container-shell flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div><p className="text-sm font-extrabold tracking-[-.04em] text-ink">melyqra<span className="font-medium text-muted">tech</span></p><p className="mt-1 text-[10px] text-muted">Software, AI and digital products. Nairobi, Kenya.</p></div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-semibold text-muted"><a className="focus-ring rounded" href="/privacy">Privacy</a><a className="focus-ring rounded" href="/terms">Terms</a><a className="focus-ring rounded" href="#top">Back to top ↑</a></nav>
          <p className="text-[10px] text-muted">© {new Date().getFullYear()} Melyqra Tech. All rights reserved.</p>
        </div>
      </footer>
      </div>
    </div>
  );
}
