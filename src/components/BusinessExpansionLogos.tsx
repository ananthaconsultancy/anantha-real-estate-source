import { useState } from "react";
import { Pause, Play } from "lucide-react";
import "./BusinessExpansionLogos.css";

const companies = [
  { name: "BSH Home Appliances", logo: "bsh.svg" },
  { name: "Lenskart", logo: "lenskart.png" },
  { name: "Franchise India", logo: "franchise-india.jpg" },
  { name: "Prestige Home Appliances", logo: "prestige.png" },
  { name: "Kothari Jewellers", logo: "kothari.png" },
  { name: "Garden Vareli", logo: "garden-vareli.jpg" },
  { name: "Three O’Clock Café", logo: "three-oclock.png" },
];

function CompanyLogo({ name, logo }: (typeof companies)[number]) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <li className="expansion-logos__card rounded-xl border border-slate-200 bg-white px-4 py-3">
      {imageFailed ? (
        <span className="sr-only">{name}</span>
      ) : (
        <img
          src={`/expansion-logos/${logo}`}
          alt={name}
          className="h-14 w-full object-contain"
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      )}
    </li>
  );
}

export default function BusinessExpansionLogos() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-labelledby="expansion-logos-title" className="border-y border-slate-200 bg-[#f8faff] py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h2 id="expansion-logos-title" className="mb-6 text-3xl font-black tracking-tight text-[#151a3d] md:text-4xl">
          Brands That Choose Anantha Commercials for Business Expansion
        </h2>
        <div className="expansion-logos__viewport mx-auto max-w-6xl overflow-hidden">
          <div id="expansion-logos-track" className="expansion-logos__track" data-paused={paused}>
            <ul className="expansion-logos__group" role="list">
              {companies.map((company) => <CompanyLogo key={company.name} {...company} />)}
            </ul>
            <ul className="expansion-logos__group expansion-logos__copy" aria-hidden="true">
              {companies.map((company) => <CompanyLogo key={company.name} {...company} />)}
            </ul>
          </div>
        </div>
        <button
          type="button"
          className="expansion-logos__toggle mx-auto mt-3 grid h-11 w-11 place-items-center rounded-full border border-slate-300 bg-white text-[#4324a5] hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4324a5]"
          aria-controls="expansion-logos-track"
          aria-label={paused ? "Resume scrolling" : "Pause scrolling"}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
