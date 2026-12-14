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
    accent: "bg-[#e7efe6]",
    mark: "IH",
  },
  {
    index: "02 / PERSONAL AI",
    name: "Megan AI",
    status: "Live workspace",
    description: "A personal AI assistant designed to help research, prepare work and coordinate connected workflows with user control.",
    href: "https://megan.melyqratech.site/",
    action: "Meet Megan",
    accent: "bg-[#e9edf4]",
    mark: "MG",
  },
  {
    index: "03 / CUSTOMER OPERATIONS",
    name: "MCRM",
    status: "Live workspace",
    description: "A customer messaging and relationship workspace for managing conversations, contacts, team handovers and follow-ups.",
    href: "https://mcrm.melyqratech.site/",
    action: "Explore MCRM",
    accent: "bg-[#f2eadf]",
    mark: "MC",
  },
];

function Arrow() {
  return <span aria-hidden="true" className="text-base">↗</span>;
}

export default function HomePage() {
  return (
    <>
      <a href="#main" className="focus-ring sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-lime focus:px-4 focus:py-3">Skip to content</a>
      <SiteHeader />

      <main id="main">
        <section id="top" className="relative overflow-hidden border-b border-[#29483d] bg-[#0b211a]">
          <div className="hero-video absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
            <iframe
              className="pointer-events-none absolute left-1/2 top-1/2 h-[max(56.25vw,100vh)] w-[max(100vw,177.78vh)] -translate-x-1/2 -translate-y-1/2"
              src="https://www.youtube-nocookie.com/embed/WOAEoVKb2UM?autoplay=1&mute=1&controls=0&loop=1&playlist=WOAEoVKb2UM&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1"
              title="Melyqra Tech background video"
              tabIndex={-1}
              allow="autoplay; encrypted-media; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <div className="absolute inset-0 z-[1] bg-gradient-to-br from-[#071b15]/90 via-[#0a211b]/78 to-[#102d25]/82" aria-hidden="true" />
          <div className="surface-grid absolute inset-0 z-[2] opacity-[.13]" aria-hidden="true" />
          <div className="container-shell relative z-10 grid min-h-[680px] items-center gap-12 py-20 lg:grid-cols-[1.03fr_.97fr] lg:py-24">
            <div className="max-w-[650px]">
              <p className="eyebrow text-lime">Independent technology company · Kenya</p>
              <h1 className="display-title mt-7 max-w-[680px] text-[clamp(3.6rem,7.6vw,6.7rem)] font-semibold">
                We build the <span className="text-forest">systems</span> that move business forward.
              </h1>
              <p className="mt-7 max-w-[530px] text-[16px] leading-8 text-white/80 sm:text-[18px]">
                Melyqra Tech designs and engineers custom software, AI-powered workflows and digital products for organisations ready to do more with technology.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href="#contact" className="button-dark focus-ring">Start a project <Arrow /></a>
                <a href="#products" className="button-outline hero-outline focus-ring">Explore our products <span aria-hidden="true">↓</span></a>
              </div>
              <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/20 pt-5 text-[11px] font-semibold uppercase tracking-[.12em] text-white/65">
                <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-lime" /> Nairobi, Kenya</span>
                <span>Built for Africa and beyond</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[570px]">
              <div className="absolute -left-5 top-12 z-10 hidden border border-[#cdd8c8] bg-white/95 px-4 py-3 shadow-sm sm:block">
                <p className="text-[9px] font-bold uppercase tracking-[.16em] text-muted">Engineering focus</p>
                <p className="mt-1 text-sm font-bold text-forest">Useful by design.</p>
              </div>
              <div className="relative overflow-hidden border border-[#cfd7ce] bg-white p-3 shadow-[0_30px_80px_rgba(23,34,30,.12)]">
                <div className="flex items-center justify-between border-b border-line px-2 pb-3 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="flex gap-1"><i className="h-2 w-2 rounded-full bg-[#e6a28e]" /><i className="h-2 w-2 rounded-full bg-[#e9ca79]" /><i className="h-2 w-2 rounded-full bg-[#9bbd8d]" /></span>
                    <span className="ml-2 text-[10px] font-semibold tracking-wide text-muted">PRODUCT OPERATIONS / OVERVIEW</span>
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-forest">Live preview</span>
                </div>
                <div className="grid grid-cols-[118px_1fr] gap-3 pt-3">
                  <div className="hidden min-h-[330px] flex-col gap-4 bg-[#173e32] p-3 text-white sm:flex">
                    <span className="mb-3 text-[10px] font-bold tracking-widest text-lime">MELYQRA</span>
                    {["Overview", "Products", "Workflows", "Insights", "Settings"].map((item, i) => (
                      <span key={item} className={"rounded px-2 py-2 text-[9px] " + (i === 0 ? "bg-white/15 text-white" : "text-white/60")}>{item}</span>
                    ))}
                    <span className="mt-auto text-[8px] text-white/50">ENGINEERED IN KENYA</span>
                  </div>
                  <div className="min-h-[330px] p-2 sm:p-3">
                    <div className="flex items-center justify-between">
                      <div><p className="text-[9px] text-muted">PRODUCT PORTFOLIO / OVERVIEW</p><p className="mt-1 text-sm font-bold text-ink">Your digital ecosystem</p></div>
                      <span className="rounded-full bg-[#edf3e9] px-2 py-1 text-[8px] font-bold text-forest">● Connected</span>
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <div className="border border-line p-3"><p className="text-[8px] uppercase tracking-wider text-muted">Products</p><p className="mt-2 text-2xl font-semibold tracking-tight text-ink">04</p><p className="mt-1 text-[8px] text-muted">Across key workflows</p></div>
                      <div className="border border-line p-3"><p className="text-[8px] uppercase tracking-wider text-muted">Focus</p><p className="mt-2 text-2xl font-semibold tracking-tight text-ink">AI+</p><p className="mt-1 text-[8px] text-muted">Software & automation</p></div>
                    </div>
                    <div className="mt-3 border border-line p-3">
                      <div className="flex items-center justify-between"><p className="text-[9px] font-bold text-ink">Product portfolio</p><p className="text-[8px] text-muted">ECOSYSTEM</p></div>
                      {[
                        ["iHotel", "Hospitality", "bg-[#d2f36b]"],
                        ["Megan AI", "Personal assistant", "bg-[#9bb7d9]"],
                        ["MCRM", "Customer operations", "bg-[#d8b68b]"],
                        ["SmartPremises AI", "Security analytics", "bg-[#b7c7b2]"],
                      ].map(([name, category, color]) => (
                        <div key={name} className="mt-3 flex items-center gap-3 border-t border-[#edf0eb] pt-3">
                          <span className={"h-7 w-7 rounded-sm " + color} />
                          <span className="min-w-0 flex-1"><span className="block text-[10px] font-bold text-ink">{name}</span><span className="mt-0.5 block text-[8px] text-muted">{category}</span></span>
                          <span className="text-[8px] font-semibold text-[#63815c]">●</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-3 border border-[#d2dccd] bg-lime px-4 py-3 shadow-sm sm:-right-7">
                <p className="text-[9px] font-bold uppercase tracking-[.13em] text-forest">Our principle</p>
                <p className="mt-1 text-sm font-bold text-forest">Technology with purpose.</p>
              </div>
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

        <section id="products" className="section-pad bg-[#eaece5]">
          <div className="container-shell">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-[650px]"><p className="eyebrow">Built and operated by us</p><h2 className="display-title mt-5 text-5xl font-semibold sm:text-6xl">Products made for real-world work.</h2></div>
              <p className="max-w-[340px] text-sm leading-7 text-muted">We build our own products alongside client solutions. Each one starts with a practical problem and grows through engineering and feedback.</p>
            </div>
            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              {products.map((product) => (
                <article key={product.name} className="product-card flex flex-col border border-[#d1d8ce] bg-[#f8f8f4] p-5 sm:p-6">
                  <div className={"flex min-h-[172px] items-end justify-between p-5 " + product.accent}>
                    <span className="text-[9px] font-bold tracking-[.16em] text-[#4d6356]">{product.index}</span>
                    <span className="text-5xl font-black tracking-[-.09em] text-[#173e32]/80">{product.mark}</span>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-3"><span className="text-[9px] font-bold uppercase tracking-[.13em] text-muted">{product.status}</span><span className="h-1.5 w-1.5 rounded-full bg-[#80a66b]" /></div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-.045em]">{product.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-muted">{product.description}</p>
                  <a href={product.href} target="_blank" rel="noopener noreferrer" className="focus-ring mt-7 flex items-center justify-between border-t border-line pt-4 text-xs font-bold text-forest">{product.action}<Arrow /></a>
                </article>
              ))}
            </div>

            <article className="mt-4 grid gap-5 border border-[#cbd4c7] bg-[#173e32] p-6 text-white sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
              <div><div className="flex flex-wrap items-center gap-3"><span className="text-[9px] font-bold uppercase tracking-[.16em] text-lime">In development</span><span className="h-px w-8 bg-white/30" /><span className="text-[9px] font-semibold uppercase tracking-[.13em] text-white/55">Computer vision · Security operations</span></div><h3 className="mt-4 text-2xl font-semibold tracking-[-.04em]">SmartPremises AI</h3><p className="mt-2 max-w-[670px] text-sm leading-7 text-white/70">A developing security analytics platform designed to turn existing camera infrastructure into smarter incident detection, escalation and staff attendance workflows.</p></div>
              <span className="text-4xl font-semibold tracking-[-.08em] text-lime" aria-hidden="true">SP<span className="text-white/40">/AI</span></span>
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

        <section id="about" className="bg-forest py-20 text-white sm:py-24">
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

      <footer className="border-t border-line bg-[#eaece5] py-8">
        <div className="container-shell flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div><p className="text-sm font-extrabold tracking-[-.04em] text-ink">melyqra<span className="font-medium text-muted">tech</span></p><p className="mt-1 text-[10px] text-muted">Software, AI and digital products. Nairobi, Kenya.</p></div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-semibold text-muted"><a className="focus-ring rounded" href="/privacy">Privacy</a><a className="focus-ring rounded" href="/terms">Terms</a><a className="focus-ring rounded" href="#top">Back to top ↑</a></nav>
          <p className="text-[10px] text-muted">© {new Date().getFullYear()} Melyqra Tech. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
