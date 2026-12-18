import { useEffect, useState, type FC } from "react";
import { Building, Key, FileText, PiggyBank, Search, Briefcase, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollGradientReveal from "@/components/ui/scroll-gradient-reveal";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

interface ServicesProps {
  showSmallIntro?: boolean;
  showCTA?: boolean;
}

const services = [
  { id: "property-search", icon: Search, title: "Property Search", description: "Shortlist residential, commercial and land opportunities based on your location, budget and purpose." },
  { id: "property-valuation", icon: Building, title: "Property Valuation", description: "Understand asking prices and market context before making a decision." },
  { id: "buying-and-selling", icon: Key, title: "Buying & Selling", description: "Support through property discovery, site visits, negotiation and transaction coordination." },
  { id: "documentation-support", icon: FileText, title: "Documentation Support", description: "Guidance through the documentation process with appropriate legal and registration professionals." },
  { id: "loan-assistance", icon: PiggyBank, title: "Loan Assistance", description: "Help navigating home-loan options and the information lenders typically require." },
  { id: "investment-advisory", icon: Briefcase, title: "Investment Advisory", description: "Compare opportunities using location, use case, market conditions and long-term suitability." },
];

function ServiceWheel() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const activeIndex = ((step % services.length) + services.length) % services.length;
  const activeService = services[activeIndex];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || hovered || reducedMotion) return;
    const timer = window.setInterval(() => setStep((current) => current + 1), 3200);
    return () => window.clearInterval(timer);
  }, [paused, hovered, reducedMotion]);

  const move = (direction: number) => {
    setPaused(true);
    setStep((current) => current + direction);
  };

  return (
    <div className="mx-auto mt-12 max-w-lg" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="relative mx-auto aspect-square w-[calc(100%-3rem)] max-w-[17.5rem] sm:max-w-[25rem]">
        <div aria-hidden="true" className="absolute inset-0 rounded-full border border-[#dcd5c9]" />
        <div aria-hidden="true" className="absolute inset-[13%] rounded-full border border-dashed border-[#e7e0d5]" />
        <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-[#ded5c7] to-[#b97739]" />
        <div aria-hidden="true" className="absolute inset-[30%] grid place-items-center rounded-full border border-[#e6dfd4] bg-white p-3 shadow-sm ring-4 ring-[#f0ebe3] sm:p-5">
          <img src={logo} alt="" className="h-full w-full object-contain" />
        </div>
        {services.map(({ id, icon: Icon, title }, index) => {
          const angle = 180 + (index - step) * (360 / services.length);
          const active = index === activeIndex;
          return (
            <div key={id} className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-in-out motion-reduce:transition-none" style={{ transform: `rotate(${angle}deg)` }}>
              <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                <a
                  href={`#service-${id}`}
                  aria-label={`Read about ${title}`}
                  aria-current={active ? "true" : undefined}
                  onFocus={() => setPaused(true)}
                  className={`pointer-events-auto grid size-11 place-items-center rounded-full border bg-white shadow-sm transition-[transform,background-color,color,box-shadow] duration-700 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#765327] sm:size-16 ${active ? "border-[#af7844] text-[#884a1e] ring-4 ring-[#f1e2d1]" : "border-[#e6dfd4] text-[#765327] hover:bg-[#f9f1e6]"}`}
                  style={{ transform: `rotate(${-angle}deg)` }}
                >
                  <Icon aria-hidden="true" className="size-5 sm:size-7" strokeWidth={1.6} />
                </a>
              </div>
            </div>
          );
        })}
      </div>
      <div className="relative mt-10 flex items-center justify-center gap-2 sm:mt-12">
        <Button size="icon" variant="outline" type="button" aria-label="Previous service" onClick={() => move(-1)}>
          <ChevronLeft aria-hidden="true" size={19} />
        </Button>
        <p className="min-w-0 basis-44 text-center text-sm font-semibold text-foreground sm:text-base">{activeService.title}</p>
        <Button size="icon" variant="outline" type="button" aria-label="Next service" onClick={() => move(1)}>
          <ChevronRight aria-hidden="true" size={19} />
        </Button>
        {!reducedMotion && (
          <Button size="icon" variant="outline" type="button" aria-label={paused ? "Resume service rotation" : "Pause service rotation"} onClick={() => setPaused((value) => !value)}>
            {paused ? <Play aria-hidden="true" size={16} /> : <Pause aria-hidden="true" size={16} />}
          </Button>
        )}
      </div>
    </div>
  );
}

const Services: FC<ServicesProps> = ({ showSmallIntro = true, showCTA = true }) => (
  <section id="services" aria-labelledby="services-title" className="section-rule relative isolate bg-[#faf9f6] py-16 md:py-24">
    <ScrollGradientReveal />
    <div className="container mx-auto px-4">
      <div className="mx-auto max-w-4xl text-center">
        <h2 id="services-title" className="font-display text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-6xl">
          Real estate support from first search to final decision.
        </h2>
        {showSmallIntro && (
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Straightforward help for buyers, sellers and investors who want local support without unnecessary complexity.
          </p>
        )}
      </div>

      <ServiceWheel />

      <dl className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {services.map(({ id, icon: Icon, title, description }) => (
          <div key={id} id={`service-${id}`} className="scroll-mt-28 rounded-2xl border border-[#e6dfd4] bg-white p-5 md:p-6">
            <dt className="flex items-center gap-3 font-display text-lg font-semibold text-foreground md:text-xl">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f6efe4] text-[#765327]">
                <Icon aria-hidden="true" size={19} strokeWidth={1.6} />
              </span>
              {title}
            </dt>
            <dd className="mt-3 leading-relaxed text-muted-foreground">{description}</dd>
          </div>
        ))}
      </dl>
      {showCTA && (
        <div className="mt-8 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link to="/services">View all services <ArrowUpRight aria-hidden="true" size={16} /></Link>
          </Button>
        </div>
      )}
    </div>
  </section>
);

export default Services;
