import type { FC } from "react";
import { Building, Key, FileText, PiggyBank, Search, Briefcase, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

interface ServicesProps {
  showSmallIntro?: boolean;
  showCTA?: boolean;
}

const services = [
  { id: "property-search", icon: Search, title: "Property Search", position: "left-[3%] top-[24%]", description: "Shortlist residential, commercial and land opportunities based on your location, budget and purpose." },
  { id: "property-valuation", icon: Building, title: "Property Valuation", position: "left-[14%] top-[62%]", description: "Understand asking prices and market context before making a decision." },
  { id: "buying-and-selling", icon: Key, title: "Buying & Selling", position: "left-[33%] top-[89%]", description: "Support through property discovery, site visits, negotiation and transaction coordination." },
  { id: "documentation-support", icon: FileText, title: "Documentation Support", position: "left-[67%] top-[89%]", description: "Guidance through the documentation process with appropriate legal and registration professionals." },
  { id: "loan-assistance", icon: PiggyBank, title: "Loan Assistance", position: "left-[86%] top-[62%]", description: "Help navigating home-loan options and the information lenders typically require." },
  { id: "investment-advisory", icon: Briefcase, title: "Investment Advisory", position: "left-[97%] top-[24%]", description: "Compare opportunities using location, use case, market conditions and long-term suitability." },
];

const Services: FC<ServicesProps> = ({ showSmallIntro = true, showCTA = true }) => (
  <section id="services" aria-labelledby="services-title" className="section-rule bg-[#faf9f6] py-16 md:py-24">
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

      <div className="relative mx-auto mt-12 hidden h-72 max-w-5xl lg:mx-12 lg:block xl:mx-auto">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-full rounded-b-[50%_100%] border-x border-b border-[#ded8cd]" />
        <div className="absolute left-1/2 top-[48%] grid size-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#e6dfd4] bg-white p-5 shadow-sm ring-4 ring-[#f0ebe3]">
          <img src={logo} alt="Anantha Real Estate" className="h-full w-full object-contain" />
        </div>
        {services.map(({ id, icon: Icon, title, position }) => (
          <a
            key={id}
            href={`#service-${id}`}
            aria-label={`Read about ${title}`}
            className={`absolute grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#e6dfd4] bg-white text-[#765327] shadow-sm transition-colors hover:border-[#a37a45] hover:bg-[#f9f1e6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#765327] xl:size-20 ${position}`}
          >
            <Icon aria-hidden="true" className="size-7" strokeWidth={1.6} />
          </a>
        ))}
      </div>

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
