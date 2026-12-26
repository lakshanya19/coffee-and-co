import { useState } from 'react';
import { MapPin, Clock, Phone, Mail, Navigation } from 'lucide-react';

export default function VisitCafe() {
  const [mapZoomed, setMapZoomed] = useState(false);

  return (
    <section
      id="visit"
      className="relative bg-[#FAF6F0] py-24 text-[#2B1810] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full bg-[#1B4D2E] px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-white uppercase">
              06 / Visit Our Café
            </span>
            <h2 className="font-anton mt-4 text-5xl leading-[0.95] text-[#2B1810] uppercase sm:text-6xl lg:text-7xl">
              The Brera <span className="text-[#1B4D2E]">Atelier</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed font-medium text-[#5C4336]">
            Step inside our travertine espresso bar in the heart of Milan’s
            Brera district for signature frappes, slow-bar tastings, and fresh
            roasts.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Café Interior Photo */}
          <div className="relative overflow-hidden rounded-[2rem] bg-white p-3 shadow-[0_20px_50px_rgba(43,24,16,0.1)] lg:col-span-7">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-[1.5rem]">
              <img
                src="./images/cafe-interior.jpg"
                alt="Coffee & Co. Flagship Café Interior"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B1810]/70 via-transparent to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 rounded-2xl bg-[#FAF6F0]/95 p-5 shadow-lg backdrop-blur-md">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#B45E26] uppercase">
                      Flagship Sanctuary
                    </span>
                    <p className="font-anton mt-1 text-2xl text-[#2B1810] uppercase">
                      Via Solferino 42, 20121 Milano
                    </p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Via+Solferino+42+Milano"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1B4D2E] px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-white uppercase transition-transform hover:scale-105"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Info + Interactive Map */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-[2rem] bg-white p-7 shadow-[0_14px_40px_rgba(43,24,16,0.07)]">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3ECE1] text-[#B45E26]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#5C4336] uppercase">
                      Address
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-[#2B1810]">
                      Via Solferino 42, Brera District, 20121 Milan, Italy
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3ECE1] text-[#1B4D2E]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#5C4336] uppercase">
                      Opening Hours
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-[#2B1810]">
                      Mon – Fri: 07:30 – 19:30
                    </p>
                    <p className="text-sm text-[#5C4336]">
                      Sat – Sun: 08:30 – 20:00
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 border-t border-[#2B1810]/10 pt-5 sm:grid-cols-2">
                  <a
                    href="tel:+390289451230"
                    className="flex items-center gap-2.5 text-xs font-semibold text-[#2B1810] hover:text-[#1B4D2E]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#1B4D2E]" />
                    <span>+39 02 8945 1230</span>
                  </a>
                  <a
                    href="mailto:hello@coffeeandco.com"
                    className="flex items-center gap-2.5 text-xs font-semibold text-[#2B1810] hover:text-[#1B4D2E]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#1B4D2E]" />
                    <span>hello@coffeeandco.com</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Cream & Forest Green Map */}
            <div
              onClick={() => setMapZoomed((prev) => !prev)}
              data-cursor="ZOOM"
              className="relative min-h-[220px] flex-1 cursor-pointer overflow-hidden rounded-[2rem] bg-[#F3ECE1] p-5 shadow-[0_14px_40px_rgba(43,24,16,0.07)]"
            >
              <svg
                viewBox="0 0 400 220"
                className={`h-full w-full transition-transform duration-700 ${
                  mapZoomed ? 'scale-125' : 'scale-100'
                }`}
              >
                <g stroke="#D9CBB8" strokeWidth="2" fill="none">
                  <path d="M0 55 L400 75" />
                  <path d="M0 135 L400 115" />
                  <path d="M95 0 L125 220" />
                  <path d="M210 0 L195 220" stroke="#1B4D2E" strokeOpacity="0.45" strokeWidth="3" />
                  <path d="M315 0 L295 220" />
                  <rect x="135" y="75" width="52" height="42" rx="6" fill="#FAF6F0" />
                  <rect x="220" y="30" width="68" height="36" rx="6" fill="#FAF6F0" />
                  <rect x="225" y="135" width="60" height="45" rx="6" fill="#FAF6F0" />
                </g>

                <text x="148" y="19" fill="#5C4336" fontSize="8" fontWeight="bold" fontFamily="monospace">
                  VIA SOLFERINO
                </text>
                <text x="20" y="128" fill="#5C4336" fontSize="8" fontWeight="bold" fontFamily="monospace">
                  CORSO GARIBALDI
                </text>

                <circle cx="202" cy="106" r="22" fill="#1B4D2E" fillOpacity="0.18" />
                <circle cx="202" cy="106" r="9" fill="#1B4D2E" />
                <circle cx="202" cy="106" r="3.5" fill="#FAF6F0" />
              </svg>

              <div className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white px-3.5 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-[#2B1810] uppercase shadow-sm">
                45.4741° N, 9.1886° E · Click to {mapZoomed ? 'Reset' : 'Zoom'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
